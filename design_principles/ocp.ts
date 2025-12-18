// Open/Closed Principle (OCP)
// Classes should be open for extension but closed for modification

// Bad Example - Modifying existing code for new requirements
class BadPaymentProcessor {
    processPayment(amount: number, type: string): void {
        if (type === 'credit') {
            console.log(`Processing credit card payment: $${amount}`);
        } else if (type === 'debit') {
            console.log(`Processing debit card payment: $${amount}`);
        } else if (type === 'paypal') {
            // Need to modify this class to add new payment method
            console.log(`Processing PayPal payment: $${amount}`);
        }
    }
}

// Good Example - Open for extension, closed for modification
interface PaymentMethod {
    process(amount: number): void;
}

class CreditCardPayment implements PaymentMethod {
    process(amount: number): void {
        console.log(`Processing credit card payment: $${amount}`);
    }
}

class DebitCardPayment implements PaymentMethod {
    process(amount: number): void {
        console.log(`Processing debit card payment: $${amount}`);
    }
}

class PayPalPayment implements PaymentMethod {
    process(amount: number): void {
        console.log(`Processing PayPal payment: $${amount}`);
    }
}

class GoodPaymentProcessor {
    processPayment(amount: number, method: PaymentMethod): void {
        method.process(amount);
    }
}

export { BadPaymentProcessor, GoodPaymentProcessor, CreditCardPayment, DebitCardPayment, PayPalPayment };
