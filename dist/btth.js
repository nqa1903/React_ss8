class Book {
    constructor(id, title, author, year) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
    }
}
class Library {
    constructor() {
        this.books = [];
    }
    // 1. Thêm sách vào thư viện
    addBook(book) {
        this.books.push(book);
    }
    // 2. Tìm sách theo id
    getBookById(id) {
        return this.books.find(book => book.id === id);
    }
    // 3. Xóa sách khỏi thư viện
    removeBook(id) {
        let index = this.books.findIndex(book => book.id === id);
        if (index !== -1) {
            let confirmDelete = confirm(`Chắc chắn xóa "${this.books[index].title}"?`);
            if (confirmDelete) {
                this.books.splice(index, 1);
            }
        }
        else {
            console.log(`Không tìm thấy sách có id: ${id}`);
        }
    }
    // 4. Cập nhật thông tin sách
    updateBook(id, updatedBook) {
        let index = this.books.findIndex(book => book.id === id);
        if (index !== -1) {
            this.books[index] = updatedBook;
        }
        else {
            console.log(`Không tìm thấy sách có id: ${id}`);
        }
    }
    // 5. Tìm sách theo tiêu đề hoặc tác giả
    findBookByTitleOrAuthor(searchTerm) {
        let lowerTerm = searchTerm.toLowerCase();
        return this.books.filter(book => book.title.toLowerCase().includes(lowerTerm) ||
            book.author.toLowerCase().includes(lowerTerm));
    }
    // 6. Lấy tổng số sách
    getTotalBooks() {
        return this.books.length;
    }
    // 7. Tìm sách theo năm xuất bản
    findBooksByYear(year) {
        return this.books.filter(book => book.year === year);
    }
}
const lib = new Library();
lib.addBook(new Book(1, "Lập trình TypeScript", "Nguyễn Văn A", 2023));
lib.addBook(new Book(2, "Học JavaScript", "Trần Văn B", 2021));
console.log(lib.getBookById(1));
console.log(lib.findBookByTitleOrAuthor("typescript"));
console.log(lib.findBooksByYear(2023));
