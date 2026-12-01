import { Book, Library } from "./model.js";

const STORAGE_KEY = "library-books-v1";

export function loadLibrary() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? Library.fromData(JSON.parse(raw)) : new Library();
    } catch {
        return new Library();
    }
}

export function saveLibrary(library) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(library.toJSON()));
}

export function createBook(formData) {
    const year = formData.year ? Number(formData.year) : null;
    return new Book({ title: formData.title, author: formData.author, year });
}

export function filterBooks(library, { query = "", onlyUnread = false } = {}) {
    const q = query.trim().toLowerCase();
    return library.all().filter(book => {
        const matches = !q || book.title.toLowerCase().includes(q) || book.author.toLowerCase().includes(q);
        const unreadOk = !onlyUnread || !book.read;
        return matches && unreadOk;
    });
}

export function getStats(library) {
    const all = library.all();
    const read = all.filter(b => b.read).length;
    return { total: all.length, read, unread: all.length - read };
}