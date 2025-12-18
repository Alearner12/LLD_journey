// Strategy Pattern
// Defines a family of algorithms, encapsulates each one, and makes them interchangeable

// Strategy Interface
interface PaymentStrategy {
    pay(amount: number): void;
    validatePayment(): boolean;
}

// Concrete Strategies
class CreditCardStrategy implements PaymentStrategy {
    constructor(
        private cardNumber: string,
        private cvv: string,
        private expiryDate: string
    ) {}

    validatePayment(): boolean {
        console.log('Validating credit card...');
        return this.cardNumber.length === 16 && this.cvv.length === 3;
    }

    pay(amount: number): void {
        if (this.validatePayment()) {
            console.log(`Paid $${amount} using Credit Card ending in ${this.cardNumber.slice(-4)}`);
        } else {
            console.log('Invalid credit card details!');
        }
    }
}

class PayPalStrategy implements PaymentStrategy {
    constructor(private email: string, private password: string) {}

    validatePayment(): boolean {
        console.log('Validating PayPal account...');
        return this.email.includes('@') && this.password.length >= 6;
    }

    pay(amount: number): void {
        if (this.validatePayment()) {
            console.log(`Paid $${amount} using PayPal account ${this.email}`);
        } else {
            console.log('Invalid PayPal credentials!');
        }
    }
}

class CryptocurrencyStrategy implements PaymentStrategy {
    constructor(private walletAddress: string) {}

    validatePayment(): boolean {
        console.log('Validating cryptocurrency wallet...');
        return this.walletAddress.length === 42;
    }

    pay(amount: number): void {
        if (this.validatePayment()) {
            console.log(`Paid $${amount} using Cryptocurrency wallet ${this.walletAddress}`);
        } else {
            console.log('Invalid wallet address!');
        }
    }
}

// Context
class ShoppingCart {
    private items: Map<string, number> = new Map();
    private paymentStrategy?: PaymentStrategy;

    addItem(item: string, price: number): void {
        this.items.set(item, price);
        console.log(`Added ${item} for $${price}`);
    }

    removeItem(item: string): void {
        if (this.items.delete(item)) {
            console.log(`Removed ${item}`);
        }
    }

    calculateTotal(): number {
        let total = 0;
        for (const price of this.items.values()) {
            total += price;
        }
        return total;
    }

    setPaymentStrategy(strategy: PaymentStrategy): void {
        this.paymentStrategy = strategy;
    }

    checkout(): void {
        if (!this.paymentStrategy) {
            console.log('Please select a payment method!');
            return;
        }

        const total = this.calculateTotal();
        console.log(`\nTotal amount: $${total}`);
        this.paymentStrategy.pay(total);
        this.items.clear();
    }
}

// Example 2: Sorting Strategy
interface SortStrategy {
    sort(data: number[]): number[];
}

class BubbleSort implements SortStrategy {
    sort(data: number[]): number[] {
        console.log('Sorting using Bubble Sort');
        const arr = [...data];
        for (let i = 0; i < arr.length; i++) {
            for (let j = 0; j < arr.length - i - 1; j++) {
                if (arr[j] > arr[j + 1]) {
                    [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                }
            }
        }
        return arr;
    }
}

class QuickSort implements SortStrategy {
    sort(data: number[]): number[] {
        console.log('Sorting using Quick Sort');
        if (data.length <= 1) return data;
        
        const pivot = data[Math.floor(data.length / 2)];
        const left = data.filter(x => x < pivot);
        const middle = data.filter(x => x === pivot);
        const right = data.filter(x => x > pivot);
        
        return [...this.sort(left), ...middle, ...this.sort(right)];
    }
}

class MergeSort implements SortStrategy {
    sort(data: number[]): number[] {
        console.log('Sorting using Merge Sort');
        if (data.length <= 1) return data;
        
        const mid = Math.floor(data.length / 2);
        const left = this.sort(data.slice(0, mid));
        const right = this.sort(data.slice(mid));
        
        return this.merge(left, right);
    }

    private merge(left: number[], right: number[]): number[] {
        const result: number[] = [];
        let i = 0, j = 0;
        
        while (i < left.length && j < right.length) {
            if (left[i] < right[j]) {
                result.push(left[i++]);
            } else {
                result.push(right[j++]);
            }
        }
        
        return result.concat(left.slice(i)).concat(right.slice(j));
    }
}

class Sorter {
    private strategy?: SortStrategy;

    setStrategy(strategy: SortStrategy): void {
        this.strategy = strategy;
    }

    sort(data: number[]): number[] {
        if (!this.strategy) {
            console.log('No sorting strategy set!');
            return data;
        }
        return this.strategy.sort(data);
    }
}

// Example 3: Compression Strategy
interface CompressionStrategy {
    compress(file: string): string;
}

class ZipCompression implements CompressionStrategy {
    compress(file: string): string {
        console.log('Compressing using ZIP');
        return `${file}.zip`;
    }
}

class RarCompression implements CompressionStrategy {
    compress(file: string): string {
        console.log('Compressing using RAR');
        return `${file}.rar`;
    }
}

class Compressor {
    constructor(private strategy: CompressionStrategy) {}

    setStrategy(strategy: CompressionStrategy): void {
        this.strategy = strategy;
    }

    compressFile(file: string): string {
        return this.strategy.compress(file);
    }
}

// Usage
const cart = new ShoppingCart();
cart.addItem('Book', 15);
cart.addItem('Pen', 5);
cart.addItem('Notebook', 10);

// Pay with credit card
cart.setPaymentStrategy(new CreditCardStrategy('1234567812345678', '123', '12/25'));
cart.checkout();

// Add more items
cart.addItem('Laptop', 1000);
cart.addItem('Mouse', 25);

// Pay with PayPal
cart.setPaymentStrategy(new PayPalStrategy('user@example.com', 'password123'));
cart.checkout();

// Sorting example
const sorter = new Sorter();
const data = [64, 34, 25, 12, 22, 11, 90];

sorter.setStrategy(new BubbleSort());
console.log(sorter.sort(data));

sorter.setStrategy(new QuickSort());
console.log(sorter.sort(data));

export { PaymentStrategy, CreditCardStrategy, PayPalStrategy, ShoppingCart, SortStrategy, Sorter };
