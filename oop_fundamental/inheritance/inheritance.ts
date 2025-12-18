// inheritance enables u to code reuse by letting you define common logic once in a base 
// class  and then extend or specialized in multiple derived class 

// Use inheritance when:

//     There is a clear "is-a" relationship (e.g., Dog is an Animal, Car is a Vehicle)
//     The parent class defines common behavior or data that should be shared
//     The child class does not violate the behavior expected from the parent
//     You want to promote code reuse through shared logic and structure

// Use Inheritance with Caution

// While inheritance is powerful, it's often overused. Incorrectly applying it can lead to rigid, fragile designs that are hard to maintain.
// Common Pitfalls:

//     Misusing inheritance for code reuse: Inheriting from a class just to reuse methods, without a true “is-a” relationship, leads to poor design.
//     Deep inheritance chains: Complex hierarchies make systems difficult to understand, debug, or modify.
//     Tight coupling: Subclasses become too dependent on parent implementation details, making future changes risky.


// This is why many modern OOP designs favor composition over inheritance for better modularity and flexibility.


// like for example prefer the  composition over the inheritance when 
// u want run time bahaviour changes 
/// the relationship is "has -a " rather than "is a "



class Logger {
     
}
class printer extends logger { // printer has a logger not a logger
    // bad inheritance just to reuse log()
}

// so instead of above code use this 

class Printer {
     private logger : Logger; 
       
     constructor(logger : Logger) {
         this.logger = logger;
     }

     print(message : String) : void {
         this.logger.log(`Printing ${message}`);
     }
}



