class Vehicle {
    public name: string;
    protected year: number;
    private company: string; 
    public readonly id: number;
    constructor(id: number, name: string, year: number, company: string) {
        this.id = id;
        this.name = name;
        this.year = year;
        this.company = company;
        console.log(`ID: ${this.id}, Name: ${this.name}, Year: ${this.year}, Company: ${this.company}`);
    }
}
let v1 = new Vehicle(101, "Camry", 2020, "Toyota");
console.log(v1.id);
console.log(v1.name);