class Rectangle {
    private width: number;
    private height: number;
    constructor(width: number, height: number) {
        this.width = width;
        this.height = height;
    }
    changeW(): number {
        return this.width;
    }
    changeH(): number {
        return this.height;
    }
    w(width: number): void {
        this.width = width;
    }
    h(height: number): void {
        this.height = height;
    }
    s(): number {
        return this.width * this.height;
    }
    p(): number {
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
