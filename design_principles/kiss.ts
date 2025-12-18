// Keep It Simple Stupid (KISS) Principle
// Keep solutions simple and avoid unnecessary complexity

// Bad Example - Over-complicated
class BadCalculator {
    add(a: number, b: number): number {
        const strategy = {
            operation: 'add',
            execute: (x: number, y: number) => {
                const result = Array.from({ length: Math.abs(y) }, (_, i) => 1)
                    .reduce((acc) => acc + 1, x);
                return result;
            }
        };
        return strategy.execute(a, b);
    }
}

// Good Example - Simple and Clear
class GoodCalculator {
    add(a: number, b: number): number {
        return a + b;
    }
}

// Another Example
// Bad - Over-engineered
class BadUserValidator {
    validate(user: { name: string; age: number }): boolean {
        const validationRules = new Map<string, (value: any) => boolean>();
        validationRules.set('name', (val) => typeof val === 'string' && val.length > 0);
        validationRules.set('age', (val) => typeof val === 'number' && val > 0);
        
        return Array.from(validationRules.entries()).every(([key, rule]) => 
            rule(user[key as keyof typeof user])
        );
    }
}

// Good - Simple and readable
class GoodUserValidator {
    validate(user: { name: string; age: number }): boolean {
        return user.name.length > 0 && user.age > 0;
    }
}

export { BadCalculator, GoodCalculator, BadUserValidator, GoodUserValidator };
