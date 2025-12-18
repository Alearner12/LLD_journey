// An enum is a special data type that defines a collection of
//  constant values under a single name. Unlike primitive constants or string literals,
//   enums are type-safe, which means you can’t assign just any value to a variable declared
//    as an enum type.

// They ensure that a variable can only take one out of a predefined set of valid options.

//     In short: If a value can only be one of a predefined set of options, use an enum.


// Enums are perfect for defining categories or states that rarely change


// Defining enums for e-commerce applicatons

 enum OrderStatus {
     Placed = "Placed", 
     confirmed   = "confirmed",
     Shipped = "Shipped",
     Delivered = "Delivered",
     Cancelled = "Cancelled"
}

// this enums allow a finite set of values that product can have nothing else can be allowed


const orderStatus : OrderStatus = OrderStatus.Shipped;

if(orderStatus === OrderStatus.Shipped )  {
     console.log("Ur package is on the way");
     
}


// enums and their properties and methods

class coin {
     static readonly PENNY = new coin(1);
     static readonly NICKEL = new coin(5);
     static readonly DIME = new coin(10);
     static readonly QUARTER = new coin(25);

     private readonly value  : number; 

     private constructor(value : number)  {
         this.value = value;
     }


     getValue(): number {
          return this.value; 
     }

     static getallCoins() : coin[] {
         return [coin.PENNY  , coin.NICKEL , coin.DIME , coin.QUARTER];
        }
    }

const total  : number  = coin.DIME.getValue()  + coin.QUARTER.getValue();

