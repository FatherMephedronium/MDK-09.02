export class Book {
    static #nextId = 1;

    #id;
    #read;

    constructor({ title, author, year = null, read = false } = {}) {
        if (!title || typeof title !== "string" || title.trim() === "") {
            throw new Error("Название книги обязательно");
        }
        if (year !== null && (!Number.isInteger(year) || year < 0 || year > new Date().getFullYear())) {
            throw new Error("Некорректный год издания");
        }

        this.#id = Book.#nextId++;
        this.title = title.trim();
        this.author = (author || "Неизвестен").trim();
        this.year = year;
        this.#read = Boolean(read);
    }

    get id() { return this.#id; }
    get read() { return this.#read; }

    markRead() { this.#read = true; }
    markUnread() { this.#read = false; }

    static fromData(data) {
        const book = new Book(data);
        if (data.id) book.#id = data.id;
        return book;
    }

    toJSON() {
        return { id: this.#id, title: this.title, author: this.author, year: this.year, read: this.#read };
    }
}

export class Library {
    #books = new Map();

    add(book) {
        if (!(book instanceof Book)) throw new Error("Можно добавлять только Book");
        if (this.#books.has(book.id)) throw new Error("Книга с таким id уже есть");
        this.#books.set(book.id, book);
        return book;
    }

    remove(id) { return this.#books.delete(id); }
    get(id) { return this.#books.get(id) ?? null; }
    all() { return [...this.#books.values()]; }
    get size() { return this.#books.size; }

    static fromData(list) {
        const lib = new Library();
        list.forEach(item => lib.add(Book.fromData(item)));
        return lib;
    }

    toJSON() { return this.all().map(b => b.toJSON()); }
}