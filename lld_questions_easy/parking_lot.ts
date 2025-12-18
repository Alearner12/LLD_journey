// Parking Lot System Design

enum VehicleType {
    MOTORCYCLE = 'MOTORCYCLE',
    CAR = 'CAR',
    TRUCK = 'TRUCK'
}

enum SpotSize {
    SMALL = 'SMALL',
    MEDIUM = 'MEDIUM',
    LARGE = 'LARGE'
}

enum ParkingSpotStatus {
    AVAILABLE = 'AVAILABLE',
    OCCUPIED = 'OCCUPIED',
    RESERVED = 'RESERVED'
}

abstract class Vehicle {
    constructor(
        public licensePlate: string,
        public type: VehicleType
    ) {}

    abstract getRequiredSpotSize(): SpotSize;
}

class Motorcycle extends Vehicle {
    constructor(licensePlate: string) {
        super(licensePlate, VehicleType.MOTORCYCLE);
    }

    getRequiredSpotSize(): SpotSize {
        return SpotSize.SMALL;
    }
}

class Car extends Vehicle {
    constructor(licensePlate: string) {
        super(licensePlate, VehicleType.CAR);
    }

    getRequiredSpotSize(): SpotSize {
        return SpotSize.MEDIUM;
    }
}

class Truck extends Vehicle {
    constructor(licensePlate: string) {
        super(licensePlate, VehicleType.TRUCK);
    }

    getRequiredSpotSize(): SpotSize {
        return SpotSize.LARGE;
    }
}

class ParkingSpot {
    private status: ParkingSpotStatus;
    private vehicle: Vehicle | null;

    constructor(
        public id: string,
        public size: SpotSize,
        public floor: number
    ) {
        this.status = ParkingSpotStatus.AVAILABLE;
        this.vehicle = null;
    }

    isAvailable(): boolean {
        return this.status === ParkingSpotStatus.AVAILABLE;
    }

    canFitVehicle(vehicle: Vehicle): boolean {
        const requiredSize = vehicle.getRequiredSpotSize();
        
        if (requiredSize === SpotSize.SMALL) {
            return true; // Small vehicles can fit anywhere
        } else if (requiredSize === SpotSize.MEDIUM) {
            return this.size === SpotSize.MEDIUM || this.size === SpotSize.LARGE;
        } else {
            return this.size === SpotSize.LARGE;
        }
    }

    parkVehicle(vehicle: Vehicle): boolean {
        if (!this.isAvailable()) {
            return false;
        }

        if (!this.canFitVehicle(vehicle)) {
            return false;
        }

        this.vehicle = vehicle;
        this.status = ParkingSpotStatus.OCCUPIED;
        return true;
    }

    removeVehicle(): Vehicle | null {
        const vehicle = this.vehicle;
        this.vehicle = null;
        this.status = ParkingSpotStatus.AVAILABLE;
        return vehicle;
    }

    getVehicle(): Vehicle | null {
        return this.vehicle;
    }

    getStatus(): ParkingSpotStatus {
        return this.status;
    }
}

class ParkingTicket {
    private entryTime: Date;
    private exitTime: Date | null;
    private fee: number;

    constructor(
        public ticketId: string,
        public vehicle: Vehicle,
        public spot: ParkingSpot
    ) {
        this.entryTime = new Date();
        this.exitTime = null;
        this.fee = 0;
    }

    calculateFee(hourlyRate: number): number {
        if (!this.exitTime) {
            this.exitTime = new Date();
        }

        const hours = Math.ceil(
            (this.exitTime.getTime() - this.entryTime.getTime()) / (1000 * 60 * 60)
        );

        // Different rates for different vehicle types
        let multiplier = 1;
        if (this.vehicle.type === VehicleType.TRUCK) {
            multiplier = 2;
        } else if (this.vehicle.type === VehicleType.CAR) {
            multiplier = 1.5;
        }

        this.fee = hours * hourlyRate * multiplier;
        return this.fee;
    }

    getEntryTime(): Date {
        return this.entryTime;
    }

    getFee(): number {
        return this.fee;
    }
}

class ParkingLot {
    private static instance: ParkingLot;
    private spots: Map<string, ParkingSpot>;
    private tickets: Map<string, ParkingTicket>;
    private hourlyRate: number;
    private ticketCounter: number;

    private constructor(hourlyRate: number = 10) {
        this.spots = new Map();
        this.tickets = new Map();
        this.hourlyRate = hourlyRate;
        this.ticketCounter = 0;
    }

    static getInstance(hourlyRate?: number): ParkingLot {
        if (!ParkingLot.instance) {
            ParkingLot.instance = new ParkingLot(hourlyRate);
        }
        return ParkingLot.instance;
    }

    addSpot(spot: ParkingSpot): void {
        this.spots.set(spot.id, spot);
    }

    findAvailableSpot(vehicle: Vehicle): ParkingSpot | null {
        for (const spot of this.spots.values()) {
            if (spot.isAvailable() && spot.canFitVehicle(vehicle)) {
                return spot;
            }
        }
        return null;
    }

    parkVehicle(vehicle: Vehicle): ParkingTicket | null {
        const spot = this.findAvailableSpot(vehicle);
        
        if (!spot) {
            console.log(`No available spot for vehicle ${vehicle.licensePlate}`);
            return null;
        }

        if (spot.parkVehicle(vehicle)) {
            this.ticketCounter++;
            const ticketId = `TICKET-${this.ticketCounter}`;
            const ticket = new ParkingTicket(ticketId, vehicle, spot);
            this.tickets.set(ticketId, ticket);
            
            console.log(`\n✅ Vehicle ${vehicle.licensePlate} parked at spot ${spot.id} on floor ${spot.floor}`);
            console.log(`Ticket ID: ${ticketId}`);
            
            return ticket;
        }

        return null;
    }

    unparkVehicle(ticketId: string): number {
        const ticket = this.tickets.get(ticketId);
        
        if (!ticket) {
            console.log('Invalid ticket!');
            return 0;
        }

        const spot = ticket.spot;
        const vehicle = spot.removeVehicle();
        
        if (vehicle) {
            const fee = ticket.calculateFee(this.hourlyRate);
            this.tickets.delete(ticketId);
            
            console.log(`\n✅ Vehicle ${vehicle.licensePlate} exited from spot ${spot.id}`);
            console.log(`Parking fee: $${fee.toFixed(2)}`);
            
            return fee;
        }

        return 0;
    }

    getAvailableSpots(): number {
        let count = 0;
        for (const spot of this.spots.values()) {
            if (spot.isAvailable()) {
                count++;
            }
        }
        return count;
    }

    displayStatus(): void {
        console.log('\n=== Parking Lot Status ===');
        console.log(`Total Spots: ${this.spots.size}`);
        console.log(`Available Spots: ${this.getAvailableSpots()}`);
        console.log(`Occupied Spots: ${this.spots.size - this.getAvailableSpots()}`);
    }
}

// Usage Example
console.log('=== Parking Lot System ===\n');

const parkingLot = ParkingLot.getInstance(10);

// Add parking spots
parkingLot.addSpot(new ParkingSpot('A1', SpotSize.SMALL, 1));
parkingLot.addSpot(new ParkingSpot('A2', SpotSize.SMALL, 1));
parkingLot.addSpot(new ParkingSpot('B1', SpotSize.MEDIUM, 1));
parkingLot.addSpot(new ParkingSpot('B2', SpotSize.MEDIUM, 1));
parkingLot.addSpot(new ParkingSpot('C1', SpotSize.LARGE, 2));
parkingLot.addSpot(new ParkingSpot('C2', SpotSize.LARGE, 2));

parkingLot.displayStatus();

// Park vehicles
const motorcycle1 = new Motorcycle('MOTO-001');
const car1 = new Car('CAR-001');
const truck1 = new Truck('TRUCK-001');

const ticket1 = parkingLot.parkVehicle(motorcycle1);
const ticket2 = parkingLot.parkVehicle(car1);
const ticket3 = parkingLot.parkVehicle(truck1);

parkingLot.displayStatus();

// Unpark vehicles
if (ticket1) {
    parkingLot.unparkVehicle(ticket1.ticketId);
}

if (ticket2) {
    parkingLot.unparkVehicle(ticket2.ticketId);
}

parkingLot.displayStatus();

export { Vehicle, Motorcycle, Car, Truck, ParkingSpot, ParkingLot, ParkingTicket };
