import { loadLibrary, saveLibrary, createBook, filterBooks, getStats } from "./service.js";

const library = loadLibrary();

const $form = document.querySelector("#book-form");
const $list = document.querySelector("#book-list");
const $stats = document.querySelector("#stats");
const $search = document.querySelector("#search");
const $onlyUnread = document.querySelector("#only-unread");

function render() {
    const books = filterBooks(library, {
        query: $search.value,
        onlyUnread: $onlyUnread.checked,
    });

    $list.innerHTML = "";
    if (books.length === 0) {
        $list.innerHTML = "<li>Книг не найдено</li>";
    }

    for (const book of books) {
        const li = document.createElement("li");
        li.dataset.id = book.id;

        const info = document.createElement("span");
        info.textContent = `${book.title} — ${book.author}` +
            (book.year ? `, ${book.year}` : "") +
            (book.read ? " (прочитана)" : "");

        const toggle = document.createElement("button");
        toggle.dataset.action = "toggle";
        toggle.textContent = book.read ? "Не прочитана" : "Прочитана";

        const del = document.createElement("button");
        del.dataset.action = "delete";
        del.textContent = "Удалить";

        li.append(info, " ", toggle, " ", del);
        $list.append(li);
    }

    const s = getStats(library);
    $stats.textContent = `Всего: ${s.total} · прочитано: ${s.read} · не прочитано: ${s.unread}`;
}

$form.addEventListener("submit", e => {
    e.preventDefault();
    const fd = new FormData($form);
    try {
        library.add(createBook({
            title: fd.get("title"),
            author: fd.get("author"),
            year: fd.get("year"),
        }));
        saveLibrary(library);
        $form.reset();
        render();
    } catch (err) {
        alert(err.message);
    }
});

$list.addEventListener("click", e => {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    const id = Number(btn.closest("li").dataset.id);
    const book = library.get(id);
    if (!book) return;

    if (btn.dataset.action === "delete") {
        library.remove(id);
    } else if (btn.dataset.action === "toggle") {
        book.read ? book.markUnread() : book.markRead();
    }
    saveLibrary(library);
    render();
});

$search.addEventListener("input", render);
$onlyUnread.addEventListener("change", render);

render();