// Decorator Pattern
// Adds new functionality to objects dynamically without altering their structure

// Component Interface
interface Coffee {
    cost(): number;
    description(): string;
}

// Concrete Component
class SimpleCoffee implements Coffee {
    cost(): number {
        return 5;
    }

    description(): string {
        return 'Simple Coffee';
    }
}

// Decorator Base Class
abstract class CoffeeDecorator implements Coffee {
    protected coffee: Coffee;

    constructor(coffee: Coffee) {
        this.coffee = coffee;
    }

    abstract cost(): number;
    abstract description(): string;
}

// Concrete Decorators
class MilkDecorator extends CoffeeDecorator {
    cost(): number {
        return this.coffee.cost() + 2;
    }

    description(): string {
        return this.coffee.description() + ', Milk';
    }
}

class SugarDecorator extends CoffeeDecorator {
    cost(): number {
        return this.coffee.cost() + 1;
    }

    description(): string {
        return this.coffee.description() + ', Sugar';
    }
}

class WhipDecorator extends CoffeeDecorator {
    cost(): number {
        return this.coffee.cost() + 3;
    }

    description(): string {
        return this.coffee.description() + ', Whipped Cream';
    }
}

// Example 2: Text Formatting
interface Text {
    getContent(): string;
}

class PlainText implements Text {
    constructor(private content: string) {}

    getContent(): string {
        return this.content;
    }
}

abstract class TextDecorator implements Text {
    protected text: Text;

    constructor(text: Text) {
        this.text = text;
    }

    abstract getContent(): string;
}

class BoldDecorator extends TextDecorator {
    getContent(): string {
        return `<b>${this.text.getContent()}</b>`;
    }
}

class ItalicDecorator extends TextDecorator {
    getContent(): string {
        return `<i>${this.text.getContent()}</i>`;
    }
}

class UnderlineDecorator extends TextDecorator {
    getContent(): string {
        return `<u>${this.text.getContent()}</u>`;
    }
}

// Example 3: Data Source Decorator
interface DataSource {
    writeData(data: string): void;
    readData(): string;
}

class FileDataSource implements DataSource {
    private data: string = '';

    constructor(private filename: string) {}

    writeData(data: string): void {
        console.log(`Writing data to file: ${this.filename}`);
        this.data = data;
    }

    readData(): string {
        console.log(`Reading data from file: ${this.filename}`);
        return this.data;
    }
}

abstract class DataSourceDecorator implements DataSource {
    protected wrappee: DataSource;

    constructor(source: DataSource) {
        this.wrappee = source;
    }

    abstract writeData(data: string): void;
    abstract readData(): string;
}

class EncryptionDecorator extends DataSourceDecorator {
    writeData(data: string): void {
        const encrypted = this.encrypt(data);
        console.log('Encrypting data...');
        this.wrappee.writeData(encrypted);
    }

    readData(): string {
        const data = this.wrappee.readData();
        console.log('Decrypting data...');
        return this.decrypt(data);
    }

    private encrypt(data: string): string {
        return btoa(data); // Simple base64 encoding
    }

    private decrypt(data: string): string {
        return atob(data); // Simple base64 decoding
    }
}

class CompressionDecorator extends DataSourceDecorator {
    writeData(data: string): void {
        const compressed = this.compress(data);
        console.log('Compressing data...');
        this.wrappee.writeData(compressed);
    }

    readData(): string {
        const data = this.wrappee.readData();
        console.log('Decompressing data...');
        return this.decompress(data);
    }

    private compress(data: string): string {
        // Simplified compression
        return `[COMPRESSED]${data}`;
    }

    private decompress(data: string): string {
        // Simplified decompression
        return data.replace('[COMPRESSED]', '');
    }
}

// Usage
let coffee: Coffee = new SimpleCoffee();
console.log(`${coffee.description()} costs $${coffee.cost()}`);

coffee = new MilkDecorator(coffee);
console.log(`${coffee.description()} costs $${coffee.cost()}`);

coffee = new SugarDecorator(coffee);
coffee = new WhipDecorator(coffee);
console.log(`${coffee.description()} costs $${coffee.cost()}`);

// Text example
let text: Text = new PlainText('Hello World');
text = new BoldDecorator(text);
text = new ItalicDecorator(text);
console.log(text.getContent());

export { Coffee, SimpleCoffee, CoffeeDecorator, MilkDecorator, SugarDecorator, WhipDecorator };
