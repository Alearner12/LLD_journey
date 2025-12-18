// Proxy Pattern
// Provides a substitute or placeholder for another object to control access to it

// Subject Interface
interface Image {
    display(): void;
}

// Real Subject
class RealImage implements Image {
    private filename: string;

    constructor(filename: string) {
        this.filename = filename;
        this.loadFromDisk();
    }

    private loadFromDisk(): void {
        console.log(`Loading image from disk: ${this.filename}`);
        // Simulate expensive operation
    }

    display(): void {
        console.log(`Displaying image: ${this.filename}`);
    }
}

// Proxy
class ProxyImage implements Image {
    private realImage: RealImage | null = null;
    private filename: string;

    constructor(filename: string) {
        this.filename = filename;
    }

    display(): void {
        // Lazy initialization
        if (this.realImage === null) {
            this.realImage = new RealImage(this.filename);
        }
        this.realImage.display();
    }
}

// Example 2: Protection Proxy (Access Control)
interface BankAccount {
    deposit(amount: number): void;
    withdraw(amount: number): void;
    getBalance(): number;
}

class RealBankAccount implements BankAccount {
    private balance: number = 0;

    deposit(amount: number): void {
        this.balance += amount;
        console.log(`Deposited $${amount}. New balance: $${this.balance}`);
    }

    withdraw(amount: number): void {
        if (this.balance >= amount) {
            this.balance -= amount;
            console.log(`Withdrew $${amount}. New balance: $${this.balance}`);
        } else {
            console.log('Insufficient funds!');
        }
    }

    getBalance(): number {
        return this.balance;
    }
}

class BankAccountProxy implements BankAccount {
    private realAccount: RealBankAccount;
    private isAuthenticated: boolean = false;

    constructor(private password: string) {
        this.realAccount = new RealBankAccount();
    }

    authenticate(password: string): boolean {
        if (password === this.password) {
            this.isAuthenticated = true;
            console.log('Authentication successful!');
            return true;
        }
        console.log('Authentication failed!');
        return false;
    }

    deposit(amount: number): void {
        if (this.isAuthenticated) {
            this.realAccount.deposit(amount);
        } else {
            console.log('Access denied! Please authenticate first.');
        }
    }

    withdraw(amount: number): void {
        if (this.isAuthenticated) {
            this.realAccount.withdraw(amount);
        } else {
            console.log('Access denied! Please authenticate first.');
        }
    }

    getBalance(): number {
        if (this.isAuthenticated) {
            return this.realAccount.getBalance();
        }
        console.log('Access denied! Please authenticate first.');
        return 0;
    }
}

// Example 3: Caching Proxy
interface DataService {
    getData(id: string): string;
}

class RealDataService implements DataService {
    getData(id: string): string {
        console.log(`Fetching data from database for ID: ${id}`);
        // Simulate expensive database operation
        return `Data for ${id}`;
    }
}

class CachingProxy implements DataService {
    private realService: RealDataService;
    private cache: Map<string, string>;

    constructor() {
        this.realService = new RealDataService();
        this.cache = new Map();
    }

    getData(id: string): string {
        if (this.cache.has(id)) {
            console.log(`Returning cached data for ID: ${id}`);
            return this.cache.get(id)!;
        }

        const data = this.realService.getData(id);
        this.cache.set(id, data);
        return data;
    }

    clearCache(): void {
        this.cache.clear();
        console.log('Cache cleared');
    }
}

// Example 4: Logging Proxy
interface PaymentService {
    processPayment(amount: number): boolean;
}

class RealPaymentService implements PaymentService {
    processPayment(amount: number): boolean {
        console.log(`Processing payment of $${amount}`);
        return true;
    }
}

class LoggingPaymentProxy implements PaymentService {
    private realService: RealPaymentService;

    constructor() {
        this.realService = new RealPaymentService();
    }

    processPayment(amount: number): boolean {
        console.log(`[LOG] Payment processing started at ${new Date().toISOString()}`);
        console.log(`[LOG] Amount: $${amount}`);
        
        const result = this.realService.processPayment(amount);
        
        console.log(`[LOG] Payment processing completed. Success: ${result}`);
        return result;
    }
}

// Usage
const image1 = new ProxyImage('photo1.jpg');
const image2 = new ProxyImage('photo2.jpg');

// Image is loaded only when display() is called
image1.display();
image1.display(); // Image is not loaded again

// Bank account proxy
const account = new BankAccountProxy('secret123');
account.deposit(100); // Access denied
account.authenticate('secret123');
account.deposit(100); // Success

// Caching proxy
const dataService = new CachingProxy();
dataService.getData('user1'); // Fetches from database
dataService.getData('user1'); // Returns from cache

export { Image, ProxyImage, BankAccountProxy, CachingProxy, LoggingPaymentProxy };
