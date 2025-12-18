// Builder Pattern
// Constructs complex objects step by step, allowing different representations

// Product
class House {
    public walls: string = '';
    public doors: number = 0;
    public windows: number = 0;
    public roof: string = '';
    public garage: boolean = false;
    public garden: boolean = false;
    public swimmingPool: boolean = false;

    public describe(): void {
        console.log(`House with ${this.walls} walls, ${this.doors} doors, ${this.windows} windows, ${this.roof} roof`);
        if (this.garage) console.log('Has garage');
        if (this.garden) console.log('Has garden');
        if (this.swimmingPool) console.log('Has swimming pool');
    }
}

// Builder Interface
interface HouseBuilder {
    reset(): void;
    buildWalls(): this;
    buildDoors(): this;
    buildWindows(): this;
    buildRoof(): this;
    buildGarage(): this;
    buildGarden(): this;
    buildSwimmingPool(): this;
    getResult(): House;
}

// Concrete Builders
class SimpleHouseBuilder implements HouseBuilder {
    private house: House;

    constructor() {
        this.house = new House();
    }

    reset(): void {
        this.house = new House();
    }

    buildWalls(): this {
        this.house.walls = 'brick';
        return this;
    }

    buildDoors(): this {
        this.house.doors = 2;
        return this;
    }

    buildWindows(): this {
        this.house.windows = 4;
        return this;
    }

    buildRoof(): this {
        this.house.roof = 'concrete';
        return this;
    }

    buildGarage(): this {
        this.house.garage = false;
        return this;
    }

    buildGarden(): this {
        this.house.garden = false;
        return this;
    }

    buildSwimmingPool(): this {
        this.house.swimmingPool = false;
        return this;
    }

    getResult(): House {
        const result = this.house;
        this.reset();
        return result;
    }
}

class LuxuryHouseBuilder implements HouseBuilder {
    private house: House;

    constructor() {
        this.house = new House();
    }

    reset(): void {
        this.house = new House();
    }

    buildWalls(): this {
        this.house.walls = 'marble';
        return this;
    }

    buildDoors(): this {
        this.house.doors = 5;
        return this;
    }

    buildWindows(): this {
        this.house.windows = 12;
        return this;
    }

    buildRoof(): this {
        this.house.roof = 'slate';
        return this;
    }

    buildGarage(): this {
        this.house.garage = true;
        return this;
    }

    buildGarden(): this {
        this.house.garden = true;
        return this;
    }

    buildSwimmingPool(): this {
        this.house.swimmingPool = true;
        return this;
    }

    getResult(): House {
        const result = this.house;
        this.reset();
        return result;
    }
}

// Director (Optional)
class HouseDirector {
    buildMinimalHouse(builder: HouseBuilder): House {
        return builder
            .buildWalls()
            .buildDoors()
            .buildWindows()
            .buildRoof()
            .getResult();
    }

    buildFullFeaturedHouse(builder: HouseBuilder): House {
        return builder
            .buildWalls()
            .buildDoors()
            .buildWindows()
            .buildRoof()
            .buildGarage()
            .buildGarden()
            .buildSwimmingPool()
            .getResult();
    }
}

// Example 2: Pizza Builder
class Pizza {
    public size: string = '';
    public cheese: boolean = false;
    public pepperoni: boolean = false;
    public mushrooms: boolean = false;
    public olives: boolean = false;
}

class PizzaBuilder {
    private pizza: Pizza;

    constructor() {
        this.pizza = new Pizza();
    }

    setSize(size: string): this {
        this.pizza.size = size;
        return this;
    }

    addCheese(): this {
        this.pizza.cheese = true;
        return this;
    }

    addPepperoni(): this {
        this.pizza.pepperoni = true;
        return this;
    }

    addMushrooms(): this {
        this.pizza.mushrooms = true;
        return this;
    }

    addOlives(): this {
        this.pizza.olives = true;
        return this;
    }

    build(): Pizza {
        return this.pizza;
    }
}

// Usage
const director = new HouseDirector();
const simpleBuilder = new SimpleHouseBuilder();
const luxuryBuilder = new LuxuryHouseBuilder();

const simpleHouse = director.buildMinimalHouse(simpleBuilder);
simpleHouse.describe();

const luxuryHouse = director.buildFullFeaturedHouse(luxuryBuilder);
luxuryHouse.describe();

// Pizza example
const pizza = new PizzaBuilder()
    .setSize('large')
    .addCheese()
    .addPepperoni()
    .addMushrooms()
    .build();

export { House, HouseBuilder, SimpleHouseBuilder, LuxuryHouseBuilder, HouseDirector, Pizza, PizzaBuilder };
