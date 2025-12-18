// Liskov Substitution Principle (LSP)
// Objects of a superclass should be replaceable with objects of its subclasses without breaking the application

// Bad Example - Violating LSP
class BadBird {
    fly(): void {
        console.log('Flying...');
    }
}

class BadSparrow extends BadBird {
    fly(): void {
        console.log('Sparrow flying...');
    }
}

class BadPenguin extends BadBird {
    fly(): void {
        // Penguins can't fly! This violates LSP
        throw new Error('Penguins cannot fly!');
    }
}

// Good Example - Following LSP
abstract class GoodBird {
    abstract move(): void;
}

class GoodSparrow extends GoodBird {
    move(): void {
        console.log('Sparrow flying...');
    }
}

class GoodPenguin extends GoodBird {
    move(): void {
        console.log('Penguin swimming...');
    }
}

// Another approach with interfaces
interface Flyable {
    fly(): void;
}

interface Swimmable {
    swim(): void;
}

class Eagle implements Flyable {
    fly(): void {
        console.log('Eagle flying high...');
    }
}

class Penguin implements Swimmable {
    swim(): void {
        console.log('Penguin swimming...');
    }
}

export { BadBird, BadSparrow, BadPenguin, GoodBird, GoodSparrow, GoodPenguin };
