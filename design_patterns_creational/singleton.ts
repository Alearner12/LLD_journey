// Singleton Pattern
// Ensures a class has only one instance and provides a global access point to it

// Example 1: Basic Singleton
class DatabaseConnection {
    private static instance: DatabaseConnection;
    private connection: string;

    private constructor() {
        this.connection = 'Connected to database';
        console.log('Database connection created');
    }

    public static getInstance(): DatabaseConnection {
        if (!DatabaseConnection.instance) {
            DatabaseConnection.instance = new DatabaseConnection();
        }
        return DatabaseConnection.instance;
    }

    public query(sql: string): void {
        console.log(`Executing query: ${sql}`);
    }
}

// Usage
const db1 = DatabaseConnection.getInstance();
const db2 = DatabaseConnection.getInstance();
console.log(db1 === db2); // true - same instance

// Example 2: Singleton with Lazy Initialization
class Logger {
    private static instance: Logger | null = null;
    private logs: string[] = [];

    private constructor() {}

    public static getInstance(): Logger {
        if (this.instance === null) {
            this.instance = new Logger();
        }
        return this.instance;
    }

    public log(message: string): void {
        const timestamp = new Date().toISOString();
        this.logs.push(`[${timestamp}] ${message}`);
        console.log(`[${timestamp}] ${message}`);
    }

    public getLogs(): string[] {
        return [...this.logs];
    }
}

// Example 3: Thread-Safe Singleton (TypeScript doesn't have true multithreading, but this shows the pattern)
class ConfigManager {
    private static instance: ConfigManager;
    private config: Map<string, any>;
    private static isCreating: boolean = false;

    private constructor() {
        this.config = new Map();
        this.loadConfig();
    }

    private loadConfig(): void {
        this.config.set('apiUrl', 'https://api.example.com');
        this.config.set('timeout', 5000);
    }

    public static getInstance(): ConfigManager {
        if (!ConfigManager.instance) {
            if (ConfigManager.isCreating) {
                throw new Error('Cannot create multiple instances');
            }
            ConfigManager.isCreating = true;
            ConfigManager.instance = new ConfigManager();
            ConfigManager.isCreating = false;
        }
        return ConfigManager.instance;
    }

    public get(key: string): any {
        return this.config.get(key);
    }

    public set(key: string, value: any): void {
        this.config.set(key, value);
    }
}

export { DatabaseConnection, Logger, ConfigManager };
