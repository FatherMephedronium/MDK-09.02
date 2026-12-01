import { isProductArray, Product } from "./product";

const STORAGE_KEY = "catalog-products";

export function readJson(text: string): unknown {
    try {
        const parsed: unknown = JSON.parse(text);
        return parsed;
    } catch (error: unknown) {
        if (error instanceof Error) {
            throw new Error(`Не удалось прочитать JSON: ${error.message}`);
        }
        throw new Error("Неизвестная ошибка при разборе JSON");
    }
}

export function loadProducts(): Product[] {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored === null) return [];

        const parsed: unknown = JSON.parse(stored);
        if (isProductArray(parsed)) {
            return parsed;
        }
        console.warn("Структура сохранённых данных не соответствует модели Product[]");
    } catch (error: unknown) {
        console.warn("Не удалось прочитать сохранённый каталог", error);
    }
    return [];
}

export function saveProducts(products: Product[]): boolean {
    try {
        const json = JSON.stringify(products);
        localStorage.setItem(STORAGE_KEY, json);
        return true;
    } catch (error: unknown) {
        console.error("Не удалось сохранить каталог", error);
        return false;
    }
}

export function clearProducts(): void {
    localStorage.removeItem(STORAGE_KEY);
}