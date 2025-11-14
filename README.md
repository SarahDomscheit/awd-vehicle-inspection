# Vehicle Inspection System

A TypeScript-based car inspection system built with Vite that validates vehicle safety requirements.

## Features

- **Car Class**: Models a car with properties for tires, doors, seatbelt, and airbag
- **CarInspectionService**: Static service class that validates cars against safety standards
- **Type Safety**: Built with TypeScript for robust type checking

## Installation

```sh
npm install
```

## Development

Start the development server:

```sh
npm run dev
```

Open your browser and navigate to the URL shown in the terminal (typically `http://localhost:5173`).

## Inspection Criteria

A car passes inspection if it has:

- Exactly 4 tires
- A functional seatbelt
- An airbag
- Either 3 or 5 doors

## Usage Example

The [`Car`](src/main.ts) class in [src/main.ts](src/main.ts) demonstrates the inspection system:

```typescript
const car1 = new Car(4, 5, true, true); // Passes inspection
const car2 = new Car(4, 3, true, false); // Fails (no airbag)

console.log(CarInspectionService.checkCar(car1)); // true
console.log(CarInspectionService.checkCar(car2)); // false
```

## Car Class Methods

- `toString()`: Returns a string representation of the car
- `equals(otherCar)`: Compares two cars for equality

## CarInspectionService Methods

- `hasFourTires(car)`: Checks if car has 4 tires
- `hasSeatBelt(car)`: Checks if car has a seatbelt
- `hasAirBag(car)`: Checks if car has an airbag
- `hasThreeorFiveDoors(car)`: Checks if car has 3 or 5 doors
- `checkCar(car)`: Performs complete inspection

## Viewing Console Output

Open the browser developer console to see inspection results:

- **Chrome/Edge**: Press `F12` or `Ctrl + Shift + J`
- **Firefox**: Press `F12` or `Ctrl + Shift + K`
- **Safari**: Press `Cmd + Option + C`

## Technologies

- TypeScript
- Vite
- CSS

**Note**: This is a learning project for understanding object oriented programming and TypeScript.
