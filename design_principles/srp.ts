// Single Responsibility Principle (SRP)
// A class should have only one reason to change

// Bad Example - Multiple responsibilities
class BadEmployee {
    constructor(
        public name: string,
        public salary: number
    ) {}

    // Responsibility 1: Calculate pay
    calculatePay(): number {
        return this.salary * 1.1;
    }

    // Responsibility 2: Save to database
    save(): void {
        console.log(`Saving ${this.name} to database`);
    }

    // Responsibility 3: Generate report
    generateReport(): string {
        return `Employee Report: ${this.name}`;
    }
}

// Good Example - Single responsibility per class
class GoodEmployee {
    constructor(
        public name: string,
        public salary: number
    ) {}
}

class PayrollCalculator {
    calculatePay(employee: GoodEmployee): number {
        return employee.salary * 1.1;
    }
}

class EmployeeRepository {
    save(employee: GoodEmployee): void {
        console.log(`Saving ${employee.name} to database`);
    }
}

class EmployeeReportGenerator {
    generateReport(employee: GoodEmployee): string {
        return `Employee Report: ${employee.name}`;
    }
}

export { BadEmployee, GoodEmployee, PayrollCalculator, EmployeeRepository, EmployeeReportGenerator };
