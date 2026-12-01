import { isProductArray } from "./product";
import { loadProducts, saveProducts, clearProducts, readJson } from "./storage";
const jsonInput = document.getElementById("json-input");
const importBtn = document.getElementById("import-btn");
const saveBtn = document.getElementById("save-btn");
const loadBtn = document.getElementById("load-btn");
const clearBtn = document.getElementById("clear-btn");
const statusEl = document.getElementById("status");
const listEl = document.getElementById("product-list");
let currentProducts = [];
function setStatus(message, isError = false) {
    statusEl.textContent = message;
    statusEl.style.color = isError ? "crimson" : "green";
}
function renderProducts(products) {
    listEl.innerHTML = "";
    for (const product of products) {
        const li = document.createElement("li");
        const title = document.createElement("strong");
        title.textContent = product.name;
        const details = document.createElement("span");
        const category = product.category ?? "без категории";
        details.textContent = ` — ${product.price} ₽, ${category}, ${product.available ? "в наличии" : "нет в наличии"}`;
        li.append(title, details);
        listEl.appendChild(li);
    }
}
function handleImport() {
    const text = jsonInput.value.trim();
    if (text === "") {
        setStatus("Введите JSON для импорта", true);
        return;
    }
    try {
        const parsed = readJson(text);
        if (!isProductArray(parsed)) {
            setStatus("Данные не соответствуют модели Product[]", true);
            return;
        }
        currentProducts = parsed;
        renderProducts(currentProducts);
        setStatus(`Импортировано товаров: ${currentProducts.length}`);
    }
    catch (error) {
        const message = error instanceof Error ? error.message : "Неизвестная ошибка";
        setStatus(message, true);
    }
}
function handleSave() {
    if (currentProducts.length === 0) {
        setStatus("Нет данных для сохранения", true);
        return;
    }
    const ok = saveProducts(currentProducts);
    setStatus(ok ? "Каталог сохранён" : "Не удалось сохранить каталог", !ok);
}
function handleLoad() {
    const products = loadProducts();
    currentProducts = products;
    renderProducts(products);
    setStatus(products.length > 0
        ? `Загружено товаров: ${products.length}`
        : "Сохранённый каталог пуст или повреждён");
}
function handleClear() {
    clearProducts();
    currentProducts = [];
    renderProducts([]);
    setStatus("Хранилище очищено");
}
importBtn.addEventListener("click", handleImport);
saveBtn.addEventListener("click", handleSave);
loadBtn.addEventListener("click", handleLoad);
clearBtn.addEventListener("click", handleClear);
handleLoad();
