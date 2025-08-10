"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Book {
    id;
    title;
    author;
    constructor(id, title, author) {
        this.id = id;
        this.title = title;
        this.author = author;
    }
    getId() {
        return this.id;
    }
    getTitle() {
        return this.title;
    }
    getInfo() {
        return `${this.id} - ${this.title} - ${this.author}`;
    }
    update(title, author) {
        this.title = title;
        this.author = author;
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
    updateBook(id, newTitle, newAuthor) {
        for (let i of this.books) {
            if (i.getId() === id) {
                i.update(newTitle, newAuthor);
                console.log(`Đã cập nhật sách có ID ${id}`);
                return;
            }
        }
        console.log(`Không tìm thấy sách có ID ${id}`);
    }
    searchBooks(keyword) {
        let found = false;
        console.log(`Kết quả tìm kiếm cho từ khóa: "${keyword}"`);
        for (let i of this.books) {
            if (i.getTitle().toLowerCase().includes(keyword.toLowerCase())) {
                console.log(i.getInfo());
                found = true;
            }
        }
        if (!found) {
            console.log("Không tìm thấy sách nào.");
        }
    }
}
let library = new Library();
library.addBook(new Book(1, "Dế Mèn Phiêu Lưu Ký", "Tô Hoài"));
library.addBook(new Book(2, "Tắt Đèn", "Ngô Tất Tố"));
library.addBook(new Book(3, "Số Đỏ", "Vũ Trọng Phụng"));
library.addBook(new Book(4, "Lão Hạc", "Nam Cao"));
library.addBook(new Book(5, "Nhật Ký Trong Tù", "Hồ Chí Minh"));
library.viewBooks();
library.searchBooks("đỏ");
//# sourceMappingURL=main.js.map