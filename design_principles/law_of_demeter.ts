// Law of Demeter (LoD) - Principle of Least Knowledge
// An object should only talk to its immediate friends, not strangers

// Bad Example - Violating Law of Demeter
class BadAddress {
    constructor(public street: string, public city: string) {}
}

class BadPerson {
    constructor(public name: string, public address: BadAddress) {}
}

class BadCompany {
    constructor(public employees: BadPerson[]) {}
}

class BadClient {
    printEmployeeCity(company: BadCompany) {
        // Reaching through multiple objects - violation!
        const city = company.employees[0].address.city;
        console.log(city);
    }
}

// Good Example - Following Law of Demeter
class GoodAddress {
    constructor(private street: string, private city: string) {}
    
    getCity(): string {
        return this.city;
    }
}

class GoodPerson {
    constructor(private name: string, private address: GoodAddress) {}
    
    getCity(): string {
        return this.address.getCity();
    }
}

class GoodCompany {
    constructor(private employees: GoodPerson[]) {}
    
    getFirstEmployeeCity(): string {
        return this.employees[0].getCity();
    }
}

class GoodClient {
    printEmployeeCity(company: GoodCompany) {
        // Only talk to immediate friend
        const city = company.getFirstEmployeeCity();
        console.log(city);
    }
}

export { BadClient, GoodClient, BadCompany, GoodCompany };
