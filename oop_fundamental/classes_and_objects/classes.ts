export class Car {
	// attributes private by default in typescript with private keyword 
	  private brand : string; 
	  private model : string; 
	  private speed : number; 

    // constructor 
	  constructor(brand : string , model : string) {
		 this.brand = brand;
		 this.model = model; 
		 this.speed = 0; 
	  }
	  // method to change the speed 
	  accelerate(increment : number) {
			 this.speed += increment;
	  }
       // to display info
	  display() : void {
		   console.log(`${this.brand} is running at ${this.speed} km/h`); 
	  }
}
