"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehicle {
    name;
    year;
    company;
    constructor(name, year, company) {
        this.name = name;
        this.year = year;
        this.company = company;
    }
}
let v1 = new Vehicle("Camry", 2020, "Toyota");
let v2 = new Vehicle("Civic", 2022, "Honda");
console.log(v1);
console.log(v2);
//# sourceMappingURL=main.js.map