// Dependency Inversion Principle (DIP)
// High-level modules should not depend on low-level modules. Both should depend on abstractions.

// Bad Example - High-level module depends on low-level module
class BadMySQLDatabase {
    save(data: string): void {
        console.log(`Saving to MySQL: ${data}`);
    }
}

class BadUserService {
    private database: BadMySQLDatabase;
    
    constructor() {
        this.database = new BadMySQLDatabase(); // Tight coupling!
    }
    
    saveUser(user: string): void {
        this.database.save(user);
    }
}

// Good Example - Both depend on abstraction
interface Database {
    save(data: string): void;
}

class MySQLDatabase implements Database {
    save(data: string): void {
        console.log(`Saving to MySQL: ${data}`);
    }
}

class PostgreSQLDatabase implements Database {
    save(data: string): void {
        console.log(`Saving to PostgreSQL: ${data}`);
    }
}

class MongoDatabase implements Database {
    save(data: string): void {
        console.log(`Saving to MongoDB: ${data}`);
    }
}

class GoodUserService {
    private database: Database;
    
    constructor(database: Database) {
        this.database = database; // Dependency injection
    }
    
    saveUser(user: string): void {
        this.database.save(user);
    }
}

// Usage
const mysqlDb = new MySQLDatabase();
const userService1 = new GoodUserService(mysqlDb);

const mongoDb = new MongoDatabase();
const userService2 = new GoodUserService(mongoDb);

export { BadUserService, GoodUserService, MySQLDatabase, PostgreSQLDatabase, MongoDatabase };
