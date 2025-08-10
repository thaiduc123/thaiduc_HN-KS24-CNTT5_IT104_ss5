"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Rectangle {
    width;
    height;
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    changeW() {
        return this.width;
    }
    changeH() {
        return this.height;
    }
    w(width) {
        this.width = width;
    }
    h(height) {
        this.height = height;
    }
    s() {
        return this.width * this.height;
    }
    p() {
        return 2 * (this.width + this.height);
    }
}
let rect = new Rectangle(10, 5);
console.log("Chiều rộng:", rect.changeW());
console.log("Chiều dài:", rect.changeH());
console.log("Chu vi:", rect.p());
console.log("Diện tích:", rect.s());
rect.w(15);
rect.h(8);
console.log("Chiều rộng mới:", rect.changeW());
console.log("Chiều dài mới:", rect.changeH());
console.log("Chu vi mới:", rect.p());
console.log("Diện tích mới:", rect.s());
//# sourceMappingURL=main.js.map