// Composite Pattern
// Composes objects into tree structures to represent part-whole hierarchies

// Component Interface
interface FileSystemComponent {
    getName(): string;
    getSize(): number;
    display(indent?: string): void;
}

// Leaf
class File implements FileSystemComponent {
    constructor(private name: string, private size: number) {}

    getName(): string {
        return this.name;
    }

    getSize(): number {
        return this.size;
    }

    display(indent: string = ''): void {
        console.log(`${indent}📄 ${this.name} (${this.size} KB)`);
    }
}

// Composite
class Directory implements FileSystemComponent {
    private children: FileSystemComponent[] = [];

    constructor(private name: string) {}

    getName(): string {
        return this.name;
    }

    getSize(): number {
        return this.children.reduce((total, child) => total + child.getSize(), 0);
    }

    add(component: FileSystemComponent): void {
        this.children.push(component);
    }

    remove(component: FileSystemComponent): void {
        const index = this.children.indexOf(component);
        if (index !== -1) {
            this.children.splice(index, 1);
        }
    }

    display(indent: string = ''): void {
        console.log(`${indent}📁 ${this.name} (${this.getSize()} KB)`);
        this.children.forEach(child => child.display(indent + '  '));
    }
}

// Example 2: Organization Structure
interface Employee {
    getName(): string;
    getSalary(): number;
    getRole(): string;
    print(indent?: string): void;
}

class Developer implements Employee {
    constructor(private name: string, private salary: number) {}

    getName(): string {
        return this.name;
    }

    getSalary(): number {
        return this.salary;
    }

    getRole(): string {
        return 'Developer';
    }

    print(indent: string = ''): void {
        console.log(`${indent}👨‍💻 ${this.name} - ${this.getRole()} - $${this.salary}`);
    }
}

class Designer implements Employee {
    constructor(private name: string, private salary: number) {}

    getName(): string {
        return this.name;
    }

    getSalary(): number {
        return this.salary;
    }

    getRole(): string {
        return 'Designer';
    }

    print(indent: string = ''): void {
        console.log(`${indent}🎨 ${this.name} - ${this.getRole()} - $${this.salary}`);
    }
}

class Manager implements Employee {
    private subordinates: Employee[] = [];

    constructor(private name: string, private salary: number) {}

    getName(): string {
        return this.name;
    }

    getSalary(): number {
        const teamSalary = this.subordinates.reduce((total, emp) => total + emp.getSalary(), 0);
        return this.salary + teamSalary;
    }

    getRole(): string {
        return 'Manager';
    }

    addSubordinate(employee: Employee): void {
        this.subordinates.push(employee);
    }

    removeSubordinate(employee: Employee): void {
        const index = this.subordinates.indexOf(employee);
        if (index !== -1) {
            this.subordinates.splice(index, 1);
        }
    }

    print(indent: string = ''): void {
        console.log(`${indent}👔 ${this.name} - ${this.getRole()} - $${this.salary} (Team: $${this.getSalary()})`);
        this.subordinates.forEach(emp => emp.print(indent + '  '));
    }
}

// Example 3: Graphics System
interface Graphic {
    draw(): void;
    move(x: number, y: number): void;
}

class Circle implements Graphic {
    constructor(private x: number = 0, private y: number = 0, private radius: number = 10) {}

    draw(): void {
        console.log(`Drawing circle at (${this.x}, ${this.y}) with radius ${this.radius}`);
    }

    move(x: number, y: number): void {
        this.x += x;
        this.y += y;
    }
}

class Square implements Graphic {
    constructor(private x: number = 0, private y: number = 0, private size: number = 10) {}

    draw(): void {
        console.log(`Drawing square at (${this.x}, ${this.y}) with size ${this.size}`);
    }

    move(x: number, y: number): void {
        this.x += x;
        this.y += y;
    }
}

class CompositeGraphic implements Graphic {
    private graphics: Graphic[] = [];

    add(graphic: Graphic): void {
        this.graphics.push(graphic);
    }

    remove(graphic: Graphic): void {
        const index = this.graphics.indexOf(graphic);
        if (index !== -1) {
            this.graphics.splice(index, 1);
        }
    }

    draw(): void {
        console.log('Drawing composite graphic:');
        this.graphics.forEach(graphic => graphic.draw());
    }

    move(x: number, y: number): void {
        this.graphics.forEach(graphic => graphic.move(x, y));
    }
}

// Usage
const root = new Directory('root');
const home = new Directory('home');
const user = new Directory('user');

const file1 = new File('file1.txt', 100);
const file2 = new File('file2.txt', 200);
const file3 = new File('file3.txt', 150);

user.add(file1);
user.add(file2);
home.add(user);
home.add(file3);
root.add(home);

root.display();

export { FileSystemComponent, File, Directory, Employee, Developer, Designer, Manager };
