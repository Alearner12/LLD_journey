// Factory Method Pattern
// Defines an interface for creating objects, but lets subclasses decide which class to instantiate

// Product Interface
interface Vehicle {
    drive(): void;
    getType(): string;
}

// Concrete Products
class Car implements Vehicle {
    drive(): void {
        console.log('Driving a car');
    }
    
    getType(): string {
        return 'Car';
    }
}

class Bike implements Vehicle {
    drive(): void {
        console.log('Riding a bike');
    }
    
    getType(): string {
        return 'Bike';
    }
}

class Truck implements Vehicle {
    drive(): void {
        console.log('Driving a truck');
    }
    
    getType(): string {
        return 'Truck';
    }
}

// Creator (Factory) Interface
abstract class VehicleFactory {
    abstract createVehicle(): Vehicle;
    
    // Common operation
    public deliverVehicle(): void {
        const vehicle = this.createVehicle();
        console.log(`Delivering ${vehicle.getType()}`);
        vehicle.drive();
    }
}

// Concrete Factories
class CarFactory extends VehicleFactory {
    createVehicle(): Vehicle {
        return new Car();
    }
}

class BikeFactory extends VehicleFactory {
    createVehicle(): Vehicle {
        return new Bike();
    }
}

class TruckFactory extends VehicleFactory {
    createVehicle(): Vehicle {
        return new Truck();
    }
}

// Example 2: Document Factory
interface Document {
    open(): void;
    save(): void;
}

class PDFDocument implements Document {
    open(): void {
        console.log('Opening PDF document');
    }
    
    save(): void {
        console.log('Saving PDF document');
    }
}

class WordDocument implements Document {
    open(): void {
        console.log('Opening Word document');
    }
    
    save(): void {
        console.log('Saving Word document');
    }
}

abstract class DocumentFactory {
    abstract createDocument(): Document;
}

class PDFFactory extends DocumentFactory {
    createDocument(): Document {
        return new PDFDocument();
    }
}

class WordFactory extends DocumentFactory {
    createDocument(): Document {
        return new WordDocument();
    }
}

// Usage
const carFactory = new CarFactory();
carFactory.deliverVehicle();

const bikeFactory = new BikeFactory();
bikeFactory.deliverVehicle();

export { VehicleFactory, CarFactory, BikeFactory, TruckFactory, DocumentFactory, PDFFactory, WordFactory };
