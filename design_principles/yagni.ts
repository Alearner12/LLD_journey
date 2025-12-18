// You Aren't Gonna Need It (YAGNI) Principle
// Don't add functionality until it's actually needed

// Bad Example - Adding unnecessary features
class BadUserManager {
    private users: Map<string, any> = new Map();
    private userHistory: Map<string, any[]> = new Map();
    private userPreferences: Map<string, any> = new Map();
    private userSessions: Map<string, any> = new Map();
    private userAnalytics: Map<string, any> = new Map();

    addUser(id: string, user: any) {
        this.users.set(id, user);
        this.userHistory.set(id, []); // Not needed yet
        this.userPreferences.set(id, {}); // Not needed yet
        this.userSessions.set(id, {}); // Not needed yet
        this.userAnalytics.set(id, {}); // Not needed yet
    }

    getUser(id: string) {
        return this.users.get(id);
    }

    // Many unused methods
    exportUserData() { /* Complex export logic */ }
    importUserData() { /* Complex import logic */ }
    generateUserReport() { /* Complex reporting */ }
}

// Good Example - Only implement what's needed now
class GoodUserManager {
    private users: Map<string, any> = new Map();

    addUser(id: string, user: any) {
        this.users.set(id, user);
    }

    getUser(id: string) {
        return this.users.get(id);
    }

    // Add more features when they're actually required
}

export { BadUserManager, GoodUserManager };
