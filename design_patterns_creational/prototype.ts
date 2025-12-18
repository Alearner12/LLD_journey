// Prototype Pattern
// Creates new objects by copying existing objects (prototypes)

// Prototype Interface
interface Prototype {
    clone(): Prototype;
}

// Example 1: Shape Cloning
abstract class Shape implements Prototype {
    public x: number = 0;
    public y: number = 0;
    public color: string = '';

    constructor(source?: Shape) {
        if (source) {
            this.x = source.x;
            this.y = source.y;
            this.color = source.color;
        }
    }

    abstract clone(): Shape;
}

class Circle extends Shape {
    public radius: number = 0;

    constructor(source?: Circle) {
        super(source);
        if (source) {
            this.radius = source.radius;
        }
    }

    clone(): Circle {
        return new Circle(this);
    }

    draw(): void {
        console.log(`Drawing circle at (${this.x}, ${this.y}) with radius ${this.radius} and color ${this.color}`);
    }
}

class Rectangle extends Shape {
    public width: number = 0;
    public height: number = 0;

    constructor(source?: Rectangle) {
        super(source);
        if (source) {
            this.width = source.width;
            this.height = source.height;
        }
    }

    clone(): Rectangle {
        return new Rectangle(this);
    }

    draw(): void {
        console.log(`Drawing rectangle at (${this.x}, ${this.y}) with width ${this.width}, height ${this.height} and color ${this.color}`);
    }
}

// Example 2: Document Cloning
class Document implements Prototype {
    public title: string = '';
    public content: string = '';
    public author: string = '';
    public createdAt: Date;
    public metadata: Map<string, any>;

    constructor(source?: Document) {
        if (source) {
            this.title = source.title;
            this.content = source.content;
            this.author = source.author;
            this.createdAt = new Date(source.createdAt);
            this.metadata = new Map(source.metadata);
        } else {
            this.createdAt = new Date();
            this.metadata = new Map();
        }
    }

    clone(): Document {
        return new Document(this);
    }

    display(): void {
        console.log(`Title: ${this.title}`);
        console.log(`Author: ${this.author}`);
        console.log(`Content: ${this.content}`);
        console.log(`Created: ${this.createdAt.toISOString()}`);
    }
}

// Example 3: Employee Cloning with Deep Copy
class Address {
    constructor(
        public street: string,
        public city: string,
        public country: string
    ) {}

    clone(): Address {
        return new Address(this.street, this.city, this.country);
    }
}

class Employee implements Prototype {
    constructor(
        public name: string,
        public position: string,
        public salary: number,
        public address: Address
    ) {}

    clone(): Employee {
        // Deep copy
        return new Employee(
            this.name,
            this.position,
            this.salary,
            this.address.clone()
        );
    }

    display(): void {
        console.log(`${this.name} - ${this.position} - $${this.salary}`);
        console.log(`Address: ${this.address.street}, ${this.address.city}, ${this.address.country}`);
    }
}

// Prototype Registry
class ShapeRegistry {
    private shapes: Map<string, Shape> = new Map();

    addShape(key: string, shape: Shape): void {
        this.shapes.set(key, shape);
    }

    getShape(key: string): Shape | undefined {
        const shape = this.shapes.get(key);
        return shape ? shape.clone() : undefined;
    }
}

// Usage
const circle1 = new Circle();
circle1.x = 10;
circle1.y = 20;
circle1.radius = 15;
circle1.color = 'red';

const circle2 = circle1.clone();
circle2.x = 30;
circle2.color = 'blue';

circle1.draw();
circle2.draw();

// Document example
const doc1 = new Document();
doc1.title = 'Original Document';
doc1.content = 'This is the original content';
doc1.author = 'John Doe';

const doc2 = doc1.clone();
doc2.title = 'Cloned Document';

doc1.display();
doc2.display();

export { Shape, Circle, Rectangle, Document, Employee, Address, ShapeRegistry };
