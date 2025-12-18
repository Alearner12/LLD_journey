// Polymorphism lets you call the same method on different objects, and have each object respond in its own way.


// polymorphism features

//    Encourages loose coupling: You interact with abstractions (interfaces or base classes), not specific implementations.
//     Enhances flexibility: You can introduce new behaviors without modifying existing code, supporting the Open/Closed Principle.
//     Promotes scalability: Systems can grow to support more features with minimal impact on existing code.
//     Enables extensibility: You can “plug in” new implementations without touching the core business logic. 

// 1. Compile-time Polymorphism (Static Binding)

// Also known as method overloading, compile-time polymorphism occurs when:

//     You have multiple methods with the same name in the same class.
//     Each method has a different parameter list (number, type, or order).
//     The method to call is decided at compile time, based on the arguments passed.

class Calculator {
     add(a : number  , b : number ) : number ;
     add(a : number  , b : number , c ?: number) : number ; 
    add(a : number  , b : number  ,  c? : number) : number {
            if(c !== undefined)  { 
                 return a  + b + c;
            }
            return a + b; 
     }
}
let sum = new Calculator();
console.log(sum.add(3 , 4 , undefined  ));



// typescript overloads are for type safety and clarity not true run time polymorphism 



// run time polymorphism Also known as method overriding, this happens when:

//     A subclass overrides a method defined in its superclass or interface.
//     The method to invoke is determined at runtime, based on the actual object type.

// Example:
// Suppose you’re designing a system that sends notifications. You want to support email, SMS, push notifications, etc.

interface NotificationSender  {
       sendNotification(message : String) : void {
         
       }
}

// implementing the NotificatioSender in multiple ways 
class EmailSender implements NotificationSender {
     sendNotification(message: String): void {
         console.log(`Sending email  : ${message}`);
     }
}
class SmsSender implements NotificationSender {
     sendNotification(message: String): void {
         console.log(`Sending Sms  : ${message}`);
     }
}

function notifyuser(sender : NotificationSender , message : String) : void {
     sender.sendNotification(message);
}


/// now basically interface is way to implement polymorphism in the typescript  it is contract that every class must followed which implement the 
// first class and which class method will be evaulated first will be decided at the run time

interface PaymentProcesor {
     processPayment(amount : number) : void; 
          // do somethin
}

class DebitCardprocessor implements PaymentProcesor {
     processPayment(amount: number): void {
          console.log(`Processing debit card payment of ${amount}`);
          
     }
}
class CreitCardprocessor implements PaymentProcesor {
     processPayment(amount: number): void {
          console.log(`Processing  credit payment of ${amount}`);
          
     }
}


class UpiCardprocessor implements PaymentProcesor {
     processPayment(amount: number): void {
          console.log(`Processing Upi  payment of ${amount}`);
     }
}

// client code 

class paymentService {
     pay(processor : PaymentProcesor , amount : number) : void {
          processor.processPayment(amount);
     }
}

// This system can easily be extended to support new payment types (like ApplePay or Stripe) without changing PaymentService.




