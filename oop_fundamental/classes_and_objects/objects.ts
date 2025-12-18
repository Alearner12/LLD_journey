import { Car } from "./classes"; 

function main () : void {
     const suzuki = new Car("maruti" , "suzuki"); 
     const honda  = new Car("shine" , "honda");

     suzuki.accelerate(20);
     honda.accelerate(40);

     suzuki.display();
     console.log("before acceleration");
     suzuki.accelerate(40);
     console.log("after acceleration"); 
     suzuki.display();
}

main();