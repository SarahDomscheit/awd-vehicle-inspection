import "./style.css";
import typescriptLogo from "./typescript.svg";
import viteLogo from "/vite.svg";
import { setupCounter } from "./counter.ts";

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  <div>
    <a href="https://vite.dev" target="_blank">
      <img src="${viteLogo}" class="logo" alt="Vite logo" />
    </a>
    <a href="https://www.typescriptlang.org/" target="_blank">
      <img src="${typescriptLogo}" class="logo vanilla" alt="TypeScript logo" />
    </a>
    <h1>Vite + TypeScript</h1>
    <div class="card">
      <button id="counter" type="button"></button>
    </div>
    <p class="read-the-docs">
      Click on the Vite and TypeScript logos to learn more
    </p>
  </div>
`;

setupCounter(document.querySelector<HTMLButtonElement>("#counter")!);

class Car {
  numberofTires: number;
  numberofDoors: number;
  seatBelt: boolean;
  airbag: boolean;
  constructor(
    numberofTires: number = 4,
    numberofDoors: number = 4,
    seatBelt: boolean = true,
    airbag: boolean = false
  ) {
    this.numberofTires = numberofTires;
    this.numberofDoors = numberofDoors;
    this.seatBelt = seatBelt;
    this.airbag = airbag;
  }

  toString(): string {
    return `This car has ${this.numberofTires} tires, ${this.numberofDoors} doors, a seatbelt ${this.seatBelt} and an airbag ${this.airbag} `;
  }

  equals(otherCar: Car): boolean {
    return (
      this.numberofTires === otherCar.numberofTires &&
      this.numberofDoors === otherCar.numberofDoors &&
      this.seatBelt === otherCar.seatBelt &&
      this.airbag === otherCar.airbag
    );
  }
}

class CarInspectionService {
  static hasFourTires(car: Car): boolean {
    return car.numberofTires === 4;
  }
  static hasSeatBelt(car: Car): boolean {
    return car.seatBelt === true;
  }
  static hasAirBag(car: Car): boolean {
    return car.airbag === true;
  }
  static hasThreeorFiveDoors(car: Car): boolean {
    return car.numberofDoors === 3 || car.numberofDoors === 5;
  }

  static checkCar(car: Car): boolean {
    return (
      this.hasFourTires(car) &&
      this.hasSeatBelt(car) &&
      this.hasAirBag(car) &&
      this.hasThreeorFiveDoors(car)
    );
  }
}

const car1 = new Car(4, 5, true, true);
const car2 = new Car(4, 3, true, false);

console.log(car1.toString());
console.log("Car1 passes inspection:", CarInspectionService.checkCar(car1)); // true
console.log("Car2 passes inspection:", CarInspectionService.checkCar(car2)); // false
console.log("Car1 equals Car2?", car1.equals(car2)); // false
