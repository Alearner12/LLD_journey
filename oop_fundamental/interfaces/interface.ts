// At its core, an interface is a contract: a list of methods that any implementing
//  class must provide. It specifies a set of behaviors that a class agrees to
//   implement but leaves the details of those behaviors up to each implementation.
// In other words:
//  An interface defines the "what", while classes provide the "how".

// Real-World Analogy

// Consider a remote control. It exposes a standard set of buttons:

//     play()
//     pause()
//     volumeUp()
//     powerOff()

// The person using the remote doesn’t care if it controls a TV, a soundbar, or a projector, they all understand the same set of commands. 
// The remote is the interface. The devices (TV, soundbar, projector) are the implementations.

// Each device behaves differently when you press play(), but the contract remains consistent.

// this tells what must be done now how 
///  1 abstraction 
interface PaymentGateway {
       intiatePayment(amount : number ): void;
}
// // this above line defines the contract every payment gateway must provide a intiatepayment() 
// // method but it does not specify how each provider processes payment 

// // now we can create multilple implementations

class Stripepayment implements PaymentGateway {
      intiatePayment(amount: number): void {
           console.log(`payment processsing via stripe : ${amount}`)
      }
}
class RazoryPay implements PaymentGateway {
      intiatePayment(amount: number): void {
           console.log(`payment processsing via Razorpay : ${amount}`)
      }
}



// // both  stripe and razorpay implements the same interface but logic for processing the payment 
// // is different


class CheckoutService {
      private paymentGateway : PaymentGateway; 

      constructor(paymentGateway : PaymentGateway ) { 
           this.paymentGateway = paymentGateway;
      }
      setPaymentGateway(paymentGateway  : PaymentGateway) {
           this.paymentGateway  =  paymentGateway;
      }

      checkout(amount : number) : void  {
           this.paymentGateway.intiatePayment(amount);
      }
}

// // notice that the checkout service in only depens on the interface on the implementation 
// // this makes it easy to reuse or swap and extend payment providers without changing the 
// // checkout  logic 


function main() : void { 
      const stripeGateway : PaymentGateway = new Stripepayment(); 
      const service = new CheckoutService(stripeGateway); 
      service.checkout(120.40); 

      const razorpayGateway : PaymentGateway  = new RazoryPay()
      service.setPaymentGateway(razorpayGateway);
      service.checkout(100.49);
}



main()


// // checkout service does not care which payment is being used  u cant test extend or test 
// // gateway without touching its code 

// 1️⃣ Abstraction ✅
// interface PaymentGateway {
//   initiatePayment(amount: number): void;
// }


// You define what must be done

// You hide how it’s done

// ✔ Classic abstraction

// 2️⃣ Polymorphism ✅
// PaymentGateway → StripePayment
// PaymentGateway → Razorpay


// Same interface, different behavior:

// this.paymentGateway.initiatePayment(amount);


// At runtime:

// Stripe logic OR

// Razorpay logic

// ✔ Polymorphism

// 3️⃣ Dependency Inversion Principle (SOLID) ✅

// High-level modules should not depend on low-level modules.
// Both should depend on abstractions.

// class CheckoutService {
//   constructor(private paymentGateway: PaymentGateway) {}
// }


// CheckoutService ❌ does NOT depend on Stripe

// CheckoutService ❌ does NOT depend on Razorpay

// ✔ depends on interface

// This is textbook SOLID design.

// 4️⃣ Loose Coupling ✅

// You can add a new gateway without touching existing code:

// class Paypal implements PaymentGateway {
//   initiatePayment(amount: number): void {
//     console.log(`Paid via PayPal: ${amount}`);
//   }
// }


// No changes to:

// CheckoutService

// main logic

// ✔ Open–Closed Principle

// 5️⃣ Dependency Injection ✅
// new CheckoutService(stripeGateway);


// You inject the dependency instead of creating it internally.

// ✔ Enables:

// testing

// mocking

// flexibility

// 6️⃣ Testability ✅
// class MockPaymentGateway implements PaymentGateway {
//   initiatePayment(amount: number): void {
//     console.log("Mock payment");
//   }
// }


// You can test CheckoutService without real payments.