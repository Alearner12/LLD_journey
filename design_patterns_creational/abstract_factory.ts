// Abstract Factory Pattern
// Provides an interface for creating families of related objects without specifying their concrete classes

// Abstract Products
interface Button {
    render(): void;
    onClick(): void;
}

interface Checkbox {
    render(): void;
    toggle(): void;
}

// Concrete Products - Windows
class WindowsButton implements Button {
    render(): void {
        console.log('Rendering Windows button');
    }
    
    onClick(): void {
        console.log('Windows button clicked');
    }
}

class WindowsCheckbox implements Checkbox {
    render(): void {
        console.log('Rendering Windows checkbox');
    }
    
    toggle(): void {
        console.log('Windows checkbox toggled');
    }
}

// Concrete Products - Mac
class MacButton implements Button {
    render(): void {
        console.log('Rendering Mac button');
    }
    
    onClick(): void {
        console.log('Mac button clicked');
    }
}

class MacCheckbox implements Checkbox {
    render(): void {
        console.log('Rendering Mac checkbox');
    }
    
    toggle(): void {
        console.log('Mac checkbox toggled');
    }
}

// Abstract Factory
interface GUIFactory {
    createButton(): Button;
    createCheckbox(): Checkbox;
}

// Concrete Factories
class WindowsFactory implements GUIFactory {
    createButton(): Button {
        return new WindowsButton();
    }
    
    createCheckbox(): Checkbox {
        return new WindowsCheckbox();
    }
}

class MacFactory implements GUIFactory {
    createButton(): Button {
        return new MacButton();
    }
    
    createCheckbox(): Checkbox {
        return new MacCheckbox();
    }
}

// Client Code
class Application {
    private button: Button;
    private checkbox: Checkbox;
    
    constructor(factory: GUIFactory) {
        this.button = factory.createButton();
        this.checkbox = factory.createCheckbox();
    }
    
    render(): void {
        this.button.render();
        this.checkbox.render();
    }
}

// Example 2: Furniture Factory
interface Chair {
    sitOn(): void;
}

interface Table {
    putOn(): void;
}

class ModernChair implements Chair {
    sitOn(): void {
        console.log('Sitting on modern chair');
    }
}

class ModernTable implements Table {
    putOn(): void {
        console.log('Putting items on modern table');
    }
}

class VictorianChair implements Chair {
    sitOn(): void {
        console.log('Sitting on Victorian chair');
    }
}

class VictorianTable implements Table {
    putOn(): void {
        console.log('Putting items on Victorian table');
    }
}

interface FurnitureFactory {
    createChair(): Chair;
    createTable(): Table;
}

class ModernFurnitureFactory implements FurnitureFactory {
    createChair(): Chair {
        return new ModernChair();
    }
    
    createTable(): Table {
        return new ModernTable();
    }
}

class VictorianFurnitureFactory implements FurnitureFactory {
    createChair(): Chair {
        return new VictorianChair();
    }
    
    createTable(): Table {
        return new VictorianTable();
    }
}

// Usage
const windowsFactory = new WindowsFactory();
const app1 = new Application(windowsFactory);
app1.render();

const macFactory = new MacFactory();
const app2 = new Application(macFactory);
app2.render();

export { GUIFactory, WindowsFactory, MacFactory, Application, FurnitureFactory, ModernFurnitureFactory, VictorianFurnitureFactory };
