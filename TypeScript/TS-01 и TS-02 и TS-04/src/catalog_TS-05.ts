interface Product {
    id: number;
    title: string;
    price: number;
}

type CatalogState =
    | { status: "idle" }
    | { status: "loading"; startedAt: number }
    | { status: "success"; products: Product[]; loadedAt: number }
    | { status: "error"; message: string; retryable: boolean };

function assertNever(value: never): never {
    throw new Error(`Необработанный вариант состояния: ${JSON.stringify(value)}`);
}

function getStateMessage(state: CatalogState): string {
    switch (state.status) {
        case "idle":
            return "Каталог ожидает загрузки.";

        case "loading":
            return `Загрузка началась в ${new Date(state.startedAt).toLocaleTimeString("ru-RU")}.`;

        case "success": {
            const total = state.products.reduce((sum, p) => sum + p.price, 0);
            return `Загружено товаров: ${state.products.length}, общая стоимость: ${total.toFixed(2)}.`;
        }

        case "error":
            return `Ошибка: ${state.message}. ${state.retryable ? "Повтор запроса возможен." : "Повтор недоступен."}`;

        default:
            return assertNever(state);
    }
}

function formatAmount(value: string | number): string {
    if (typeof value === "string") {
        return `Строка: "${value.trim().toUpperCase()}"`;
    }
    return `Число: ${value.toFixed(2)}`;
}

interface Book {
    title: string;
    pages: number;
}

interface VideoCourse {
    title: string;
    durationMinutes: number;
}

type LearningMaterial = Book | VideoCourse;

function describeMaterial(item: LearningMaterial): string {
    if ("pages" in item) {
        return `${item.title}: ${item.pages} страниц`;
    }
    return `${item.title}: ${item.durationMinutes} минут`;
}

const products: Product[] = [
    { id: 1, title: "Клавиатура", price: 2500 },
    { id: 2, title: "Мышь", price: 1200 },
    { id: 3, title: "Монитор", price: 18000 },
];

const states: CatalogState[] = [
    { status: "idle" },
    { status: "loading", startedAt: Date.now() },
    { status: "success", products, loadedAt: Date.now() },
    { status: "error", message: "Сервер недоступен", retryable: true },
    { status: "error", message: "Доступ запрещён", retryable: false },
];

for (const state of states) {
    console.log(getStateMessage(state));
}

console.log(formatAmount("  sku-125  "));
console.log(formatAmount(42.5));

console.log(describeMaterial({ title: "TypeScript в действии", pages: 320 }));
console.log(describeMaterial({ title: "Видеокурс по TS", durationMinutes: 95 }));