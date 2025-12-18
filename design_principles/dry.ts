// Don't Repeat Yourself (DRY) Principle
// Avoid code duplication by extracting common logic into reusable functions/classes

// Bad Example - Code Duplication
class BadUserService {
    createUser(name: string, email: string) {
        console.log(`Creating user: ${name}`);
        console.log(`Email: ${email}`);
        // validation logic
        if (!email.includes('@')) {
            throw new Error('Invalid email');
        }
        // save to database
        console.log('User created successfully');
    }

    updateUser(name: string, email: string) {
        console.log(`Updating user: ${name}`);
        console.log(`Email: ${email}`);
        // validation logic (duplicated)
        if (!email.includes('@')) {
            throw new Error('Invalid email');
        }
        // update database
        console.log('User updated successfully');
    }
}

// Good Example - DRY Principle Applied
class GoodUserService {
    private validateEmail(email: string): boolean {
        if (!email.includes('@')) {
            throw new Error('Invalid email');
        }
        return true;
    }

    private logUserInfo(name: string, email: string): void {
        console.log(`User: ${name}`);
        console.log(`Email: ${email}`);
    }

    createUser(name: string, email: string) {
        this.logUserInfo(name, email);
        this.validateEmail(email);
        console.log('User created successfully');
    }

    updateUser(name: string, email: string) {
        this.logUserInfo(name, email);
        this.validateEmail(email);
        console.log('User updated successfully');
    }
}

export { BadUserService, GoodUserService };
