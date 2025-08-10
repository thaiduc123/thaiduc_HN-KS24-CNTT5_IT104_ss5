"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Book {
    title;
    author;
    constructor(title, author) {
        this.title = title;
        this.author = author;
    }
    getInfo() {
        return `${this.title} - ${this.author}`;
    }
}
class Library {
    books = [];
    addBook(book) {
        this.books.push(book);
    }
    viewBooks() {
        console.log("Danh sách sách trong thư viện:");
        for (let i of this.books) {
            console.log(i.getInfo());
        }
    }
}
let book1 = new Book("Dế Mèn Phiêu Lưu Ký", "Tô Hoài");
let book2 = new Book("Tắt Đèn", "Ngô Tất Tố");
let book3 = new Book("Số Đỏ", "Vũ Trọng Phụng");
let book4 = new Book("Lão Hạc", "Nam Cao");
let book5 = new Book("Nhật Ký Trong Tù", "Hồ Chí Minh");
let library = new Library();
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);
library.addBook(book5);
library.viewBooks();
//# sourceMappingURL=main.js.map