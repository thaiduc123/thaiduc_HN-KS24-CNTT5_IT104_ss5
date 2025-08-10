class Book {
    private id: number;
    private title: string;
    private author: string;
    constructor(id: number, title: string, author: string) {
        this.id = id;
        this.title = title;
        this.author = author;
    }
    getId(): number {
        return this.id;
    }
    getInfo(): string {
        return `${this.id} - ${this.title} - ${this.author}`;
    }
    update(title: string, author: string): void {
        this.title = title;
        this.author = author;
    }
}
class Library {
    private books: Book[] = [];
    addBook(book: Book): void {
        this.books.push(book);
    }
    viewBooks(): void {
        console.log("Danh sách sách trong thư viện:");
        for (let i of this.books) {
            console.log(i.getInfo());
        }
    }
    updateBook(id: number, newTitle: string, newAuthor: string): void {
        for (let b of this.books) {
            if (b.getId() === id) {
                b.update(newTitle, newAuthor);
                console.log(`Đã cập nhật sách có ID ${id}`);
                return;
            }
        }
        console.log(`Không tìm thấy sách có ID ${id}`);
    }
}
let book1 = new Book(1, "Dế Mèn Phiêu Lưu Ký", "Tô Hoài");
let book2 = new Book(2, "Tắt Đèn", "Ngô Tất Tố");
let book3 = new Book(3, "Số Đỏ", "Vũ Trọng Phụng");
let book4 = new Book(4, "Lão Hạc", "Nam Cao");
let book5 = new Book(5, "Nhật Ký Trong Tù", "Hồ Chí Minh");
let library = new Library();
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);
library.addBook(book5);
library.updateBook(3, "Số Đỏ (Phiên Bản Mới)", "Vũ Trọng Phụng");
library.viewBooks();
