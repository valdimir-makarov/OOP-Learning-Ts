"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.Students = void 0;
var Users = /** @class */ (function () {
    function Users(id, name, email, isActive) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.isActive = isActive;
    }
    Users.prototype.setName = function (name) {
        if (!name.trim()) {
            throw new Error("Name is Rquried");
        }
        this.name = name;
    };
    Users.prototype.setEmail = function (email) {
        if (!email.trim()) {
            throw new Error("Email is Rquried");
        }
        this.email = email;
    };
    Users.prototype.setIsActive = function (isActive) {
        this.isActive = isActive;
    };
    Users.prototype.getName = function () {
        return this.name;
    };
    Users.prototype.getEmail = function () {
        return this.email;
    };
    Users.prototype.getIsActive = function () {
        return this.isActive;
    };
    return Users;
}());
var Book = /** @class */ (function () {
    function Book(title, nameOfAuthor, relaseDate, isAvaiable) {
        (this.title = title),
            (this.nameOfAuthor = nameOfAuthor),
            (this.relaseDate = relaseDate);
        this.isAvaiable = isAvaiable;
    }
    Book.prototype.SetTile = function (title) {
        if (!title.trim()) {
            throw new Error("Title is Rquried");
        }
        this.title = title;
    };
    Book.prototype.SetAuthor = function (nameOfAuthor) {
        if (!nameOfAuthor.trim()) {
            throw new Error("Author is Rquried");
        }
        this.nameOfAuthor = nameOfAuthor;
    };
    Book.prototype.SetRelaseDate = function (relaseDate) {
        if (!relaseDate) {
            throw new Error("Relase Date is Rquried");
        }
        this.relaseDate = relaseDate;
    };
    Book.prototype.SetIsAvaiable = function (isAvaiable) {
        this.isAvaiable = isAvaiable;
    };
    Book.prototype.borrowBook = function (name) {
        if (this.isAvaiable) {
            console.log("".concat(name, " borrowed the book ").concat(this.title));
            this.isAvaiable = false;
        }
        else {
            console.log("Sorry, the book ".concat(this.title, " is currently not available."));
        }
    };
    Book.prototype.getTitle = function () {
        return this.title;
    };
    Book.prototype.getAuthor = function () {
        return this.nameOfAuthor;
    };
    Book.prototype.getRelaseDate = function () {
        return this.relaseDate;
    };
    Book.prototype.getIsAvaiable = function () {
        return this.isAvaiable;
    };
    Book.prototype.getInfo = function () {
        return "".concat(this.title);
    };
    return Book;
}());
var Students = /** @class */ (function (_super) {
    __extends(Students, _super);
    function Students(id, name, email, isActive) {
        var _this = _super.call(this, id, name, email, isActive) || this;
        _this.BorrowedBooks = [];
        return _this;
    }
    Students.prototype.borrowBook = function (book, name) {
        if (!book.getIsAvaiable) {
            throw new Error("Sorry, the book ".concat(book.getTitle(), " is currently not available."));
        }
        book.borrowBook(name);
        this.BorrowedBooks.push(book);
    };
    Students.prototype.ShowTheBorrowedBooks = function () {
        return this.BorrowedBooks.map(function (book) { return book.getTitle(); });
    };
    return Students;
}(Users));
exports.Students = Students;
var main = function () {
    var book1 = new Book('The Great Gatsby', 'F. Scott Fitzgerald', 1925, true);
    var book2 = new Book('To Kill a Mockingbird', 'Harper Lee', 1960, true);
    book1.borrowBook('Alice');
    book1.borrowBook('Bob');
    var stident1 = new Students(1, 'John Doe', "e,a m", true);
    var stident1Name = stident1.getName();
    stident1.borrowBook(book1, stident1Name);
};
main();
