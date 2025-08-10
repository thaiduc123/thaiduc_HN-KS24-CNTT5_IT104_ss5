"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Student {
    id;
    age;
    email;
    constructor(id, age, email) {
        this.id = id;
        this.age = age;
        this.email = email;
    }
}
let student1 = new Student(1, 19, "a@example.com");
let student2 = new Student(2, 19, "a@example.com");
console.log(student1.id, student1.age, student1.email);
console.log(student2.id, student2.age, student2.email);
//# sourceMappingURL=main.js.map