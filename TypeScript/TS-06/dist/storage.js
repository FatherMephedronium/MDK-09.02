import { isProductArray } from "./product";
const STORAGE_KEY = "catalog-products";
export function readJson(text) {
    try {
        const parsed = JSON.parse(text);
        return parsed;
    }
    catch (error) {
        if (error instanceof Error) {
            throw new Error(`Не удалось прочитать JSON: ${error.message}`);
        }
        throw new Error("Неизвестная ошибка при разборе JSON");
    }
}
export function loadProducts() {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored === null)
            return [];
        const parsed = JSON.parse(stored);
        if (isProductArray(parsed)) {
            return parsed;
        }
        console.warn("Структура сохранённых данных не соответствует модели Product[]");
    }
    catch (error) {
        console.warn("Не удалось прочитать сохранённый каталог", error);
    }
    return [];
}
export function saveProducts(products) {
    try {
        const json = JSON.stringify(products);
        localStorage.setItem(STORAGE_KEY, json);
        return true;
    }
    catch (error) {
        console.error("Не удалось сохранить каталог", error);
        return false;
    }
}
export function clearProducts() {
    localStorage.removeItem(STORAGE_KEY);
}
