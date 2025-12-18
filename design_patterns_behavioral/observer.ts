// Observer Pattern
// Defines a one-to-many dependency where when one object changes state, all its dependents are notified

// Observer Interface
interface Observer {
    update(data: any): void;
    getId(): string;
}

// Subject Interface
interface Subject {
    attach(observer: Observer): void;
    detach(observer: Observer): void;
    notify(data: any): void;
}

// Concrete Subject - Weather Station
class WeatherStation implements Subject {
    private observers: Observer[] = [];
    private temperature: number = 0;
    private humidity: number = 0;
    private pressure: number = 0;

    attach(observer: Observer): void {
        const exists = this.observers.some(obs => obs.getId() === observer.getId());
        if (!exists) {
            this.observers.push(observer);
            console.log(`Observer ${observer.getId()} attached`);
        }
    }

    detach(observer: Observer): void {
        const index = this.observers.findIndex(obs => obs.getId() === observer.getId());
        if (index !== -1) {
            this.observers.splice(index, 1);
            console.log(`Observer ${observer.getId()} detached`);
        }
    }

    notify(data: any): void {
        console.log('Notifying all observers...');
        for (const observer of this.observers) {
            observer.update(data);
        }
    }

    setMeasurements(temperature: number, humidity: number, pressure: number): void {
        this.temperature = temperature;
        this.humidity = humidity;
        this.pressure = pressure;
        
        this.notify({
            temperature: this.temperature,
            humidity: this.humidity,
            pressure: this.pressure
        });
    }
}

// Concrete Observers
class PhoneDisplay implements Observer {
    private id: string;

    constructor(id: string) {
        this.id = id;
    }

    getId(): string {
        return this.id;
    }

    update(data: any): void {
        console.log(`\n📱 Phone Display (${this.id}):`);
        console.log(`Temperature: ${data.temperature}°C`);
        console.log(`Humidity: ${data.humidity}%`);
        console.log(`Pressure: ${data.pressure} hPa`);
    }
}

class WindowDisplay implements Observer {
    private id: string;

    constructor(id: string) {
        this.id = id;
    }

    getId(): string {
        return this.id;
    }

    update(data: any): void {
        console.log(`\n🪟 Window Display (${this.id}):`);
        console.log(`Current temperature: ${data.temperature}°C`);
    }
}

class StatisticsDisplay implements Observer {
    private id: string;
    private temperatureHistory: number[] = [];

    constructor(id: string) {
        this.id = id;
    }

    getId(): string {
        return this.id;
    }

    update(data: any): void {
        this.temperatureHistory.push(data.temperature);
        const avg = this.temperatureHistory.reduce((a, b) => a + b, 0) / this.temperatureHistory.length;
        
        console.log(`\n📊 Statistics Display (${this.id}):`);
        console.log(`Average Temperature: ${avg.toFixed(2)}°C`);
        console.log(`Min: ${Math.min(...this.temperatureHistory)}°C`);
        console.log(`Max: ${Math.max(...this.temperatureHistory)}°C`);
    }
}

// Example 2: Newsletter System
interface Subscriber {
    update(article: string): void;
    getEmail(): string;
}

interface Publisher {
    subscribe(subscriber: Subscriber): void;
    unsubscribe(subscriber: Subscriber): void;
    notifySubscribers(article: string): void;
}

class Newsletter implements Publisher {
    private subscribers: Subscriber[] = [];

    subscribe(subscriber: Subscriber): void {
        this.subscribers.push(subscriber);
        console.log(`${subscriber.getEmail()} subscribed`);
    }

    unsubscribe(subscriber: Subscriber): void {
        const index = this.subscribers.findIndex(sub => sub.getEmail() === subscriber.getEmail());
        if (index !== -1) {
            this.subscribers.splice(index, 1);
            console.log(`${subscriber.getEmail()} unsubscribed`);
        }
    }

    notifySubscribers(article: string): void {
        console.log('\nPublishing new article...');
        for (const subscriber of this.subscribers) {
            subscriber.update(article);
        }
    }

    publishArticle(article: string): void {
        console.log(`\nNew article published: "${article}"`);
        this.notifySubscribers(article);
    }
}

class EmailSubscriber implements Subscriber {
    constructor(private email: string) {}

    getEmail(): string {
        return this.email;
    }

    update(article: string): void {
        console.log(`📧 Email sent to ${this.email}: "${article}"`);
    }
}

class SMSSubscriber implements Subscriber {
    constructor(private phone: string, private email: string) {}

    getEmail(): string {
        return this.email;
    }

    update(article: string): void {
        console.log(`📱 SMS sent to ${this.phone}: "${article}"`);
    }
}

// Usage
const weatherStation = new WeatherStation();

const phoneDisplay = new PhoneDisplay('phone-1');
const windowDisplay = new WindowDisplay('window-1');
const statsDisplay = new StatisticsDisplay('stats-1');

weatherStation.attach(phoneDisplay);
weatherStation.attach(windowDisplay);
weatherStation.attach(statsDisplay);

weatherStation.setMeasurements(25, 65, 1013);
weatherStation.setMeasurements(26, 70, 1012);

weatherStation.detach(windowDisplay);
weatherStation.setMeasurements(24, 60, 1014);

// Newsletter example
const newsletter = new Newsletter();
const sub1 = new EmailSubscriber('user1@example.com');
const sub2 = new EmailSubscriber('user2@example.com');
const sub3 = new SMSSubscriber('+1234567890', 'user3@example.com');

newsletter.subscribe(sub1);
newsletter.subscribe(sub2);
newsletter.subscribe(sub3);

newsletter.publishArticle('Introduction to Design Patterns');
newsletter.unsubscribe(sub2);
newsletter.publishArticle('SOLID Principles Explained');

export { Observer, Subject, WeatherStation, PhoneDisplay, Subscriber, Publisher, Newsletter, EmailSubscriber };
