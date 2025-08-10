class Vehicle {
  constructor(
    public name: string,
    public year: number,
    public company: string
  ) {}
}
let v1 = new Vehicle("Camry", 2020, "Toyota");
let v2 = new Vehicle("Civic", 2022, "Honda");
console.log(v1);
console.log(v2);
