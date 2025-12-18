// Interface Segregation Principle (ISP)
// Clients should not be forced to depend on interfaces they don't use

// Bad Example - Fat interface
interface BadWorker {
    work(): void;
    eat(): void;
    sleep(): void;
}

class BadHuman implements BadWorker {
    work(): void {
        console.log('Human working...');
    }
    
    eat(): void {
        console.log('Human eating...');
    }
    
    sleep(): void {
        console.log('Human sleeping...');
    }
}

class BadRobot implements BadWorker {
    work(): void {
        console.log('Robot working...');
    }
    
    eat(): void {
        // Robots don't eat! Forced to implement unused method
        throw new Error('Robots do not eat!');
    }
    
    sleep(): void {
        // Robots don't sleep! Forced to implement unused method
        throw new Error('Robots do not sleep!');
    }
}

// Good Example - Segregated interfaces
interface Workable {
    work(): void;
}

interface Eatable {
    eat(): void;
}

interface Sleepable {
    sleep(): void;
}

class GoodHuman implements Workable, Eatable, Sleepable {
    work(): void {
        console.log('Human working...');
    }
    
    eat(): void {
        console.log('Human eating...');
    }
    
    sleep(): void {
        console.log('Human sleeping...');
    }
}

class GoodRobot implements Workable {
    work(): void {
        console.log('Robot working...');
    }
    // No need to implement eat() and sleep()
}

export { BadWorker, BadHuman, BadRobot, GoodHuman, GoodRobot };
