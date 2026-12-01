interface OrderItem {
    id: number;
    title: string;
    unitPrice: number;
    quantity: number;
}

interface Order {
    id: number;
    customer: string;
    items: OrderItem[];
    discountPercent?: number;
}

type PriceFormatter = (value: number) => string;
type OrderPredicate = (order: Order) => boolean;

function calculateItemTotal(item: OrderItem): number {
    return item.unitPrice * item.quantity;
}

function calculateSubtotal(items: OrderItem[]): number {
    return items.reduce((sum, item) => sum + calculateItemTotal(item), 0);
}

function applyDiscount(subtotal: number, percent: number = 0): number {
    if (percent < 0 || percent > 100) {
        throw new Error("Discount percent must be between 0 and 100");
    }
    return subtotal - (subtotal * percent) / 100;
}

function formatPrice(value: number, currency: string = "RUB"): string {
    return `${value.toFixed(2)} ${currency}`;
}

function formatOrder(
    order: Order,
    formatter: PriceFormatter = formatPrice
): string {
    const subtotal = calculateSubtotal(order.items);
    const total = applyDiscount(subtotal, order.discountPercent ?? 0);
    const discountNote =
        order.discountPercent !== undefined
            ? ` (скидка ${order.discountPercent}%)`
            : "";
    return `Заказ #${order.id} — ${order.customer}: ${formatter(total)}${discountNote}`;
}

function selectItems(
    items: OrderItem[],
    predicate: (item: OrderItem) => boolean
): OrderItem[] {
    return items.filter(predicate);
}

const expensiveItems = (item: OrderItem): boolean => item.unitPrice > 1000;
const multiQuantityItems = (item: OrderItem): boolean => item.quantity > 1;

const orders: Order[] = [
    {
        id: 1,
        customer: "Алексей",
        items: [
            { id: 101, title: "Клавиатура", unitPrice: 3500, quantity: 2 },
            { id: 102, title: "Мышь", unitPrice: 1200, quantity: 1 },
        ],
        discountPercent: 10,
    },
    {
        id: 2,
        customer: "Мария",
        items: [
            { id: 103, title: "Монитор", unitPrice: 15000, quantity: 1 },
            { id: 104, title: "Кабель HDMI", unitPrice: 450, quantity: 3 },
            { id: 105, title: "Подставка", unitPrice: 800, quantity: 2 },
        ],
    },
    {
        id: 3,
        customer: "Иван",
        items: [
            { id: 106, title: "Ноутбук", unitPrice: 62000, quantity: 1 },
            { id: 107, title: "Рюкзак", unitPrice: 4200, quantity: 1 },
        ],
        discountPercent: 5,
    },
];

console.log("=== Сводки заказов ===");
for (const order of orders) {
    console.log(formatOrder(order));
}
console.log(formatOrder(orders[0], (v) => `$${v.toFixed(2)}`));

console.log("\n=== selectItems с разными callback ===");
const allItems = orders.flatMap((o) => o.items);
console.log(
    "Дороже 1000:",
    selectItems(allItems, expensiveItems).map((i) => i.title)
);
console.log(
    "Количество > 1:",
    selectItems(allItems, multiQuantityItems).map((i) => i.title)
);

console.log("\n=== map: названия позиций ===");
const allTitles: string[] = allItems.map((item) => item.title);
console.log(allTitles);

console.log("\n=== find: поиск по id ===");
const found = allItems.find((item) => item.id === 999);
if (found !== undefined) {
    console.log("Найдено:", found.title);
} else {
    console.log("Позиция с id 999 не найдена");
}

console.log("\n=== reduce: сумма всех позиций ===");
const grandTotal: number = calculateSubtotal(allItems);
console.log("Общая стоимость всех позиций:", formatPrice(grandTotal));

function selectOrders(orders: Order[], predicate: OrderPredicate): Order[] {
    return orders.filter(predicate);
}

const bigOrders: OrderPredicate = (order) =>
    calculateSubtotal(order.items) > 10000;
const withDiscount: OrderPredicate = (order) =>
    order.discountPercent !== undefined;

console.log("\n=== Выборка заказов ===");
console.log(
    "Крупные заказы:",
    selectOrders(orders, bigOrders).map((o) => o.id)
);
console.log(
    "Заказы со скидкой:",
    selectOrders(orders, withDiscount).map((o) => o.id)
);

function sumValues(...values: number[]): number {
    return values.reduce((sum, v) => sum + v, 0);
}

console.log("\n=== sumValues ===");
console.log(sumValues());
console.log(sumValues(10));
console.log(sumValues(1, 2, 3, 4));

function mapItems(
    items: OrderItem[],
    transform: (item: OrderItem) => OrderItem
): OrderItem[] {
    return items.map(transform);
}

const discountedPrices = mapItems(
    orders[0].items,
    (item) => ({ ...item, unitPrice: item.unitPrice * 0.9 })
);

console.log("\n=== Преобразование позиций ===");
console.log("Оригинал:", orders[0].items.map((i) => i.unitPrice));
console.log("Со скидкой 10%:", discountedPrices.map((i) => i.unitPrice));

function formatOrderCode(value: string): string;
function formatOrderCode(value: number): string;
function formatOrderCode(value: string | number): string {
    return typeof value === "number"
        ? `ORD-${value.toString().padStart(5, "0")}`
        : value.toUpperCase();
}

console.log("\n=== Перегрузка formatOrderCode ===");
console.log(formatOrderCode(42));
console.log(formatOrderCode("ord-7"));

interface CreateOrderParams {
    id: number;
    customer: string;
    items: OrderItem[];
    discountPercent?: number;
}

function createOrder(params: CreateOrderParams): Order {
    return {
        id: params.id,
        customer: params.customer,
        items: params.items,
        discountPercent: params.discountPercent,
    };
}

console.log("\n=== createOrder через объект параметров ===");
const newOrder = createOrder({
    id: 4,
    customer: "Ольга",
    items: [{ id: 108, title: "Коврик", unitPrice: 600, quantity: 1 }],
});
console.log(formatOrder(newOrder));