const productNames: string[] = [
  "Wireless mouse",
  "Mechanical keyboard",
  "Monitor 27\"",
  "USB-C hub",
  "Laptop stand",
];

const prices: number[] = [1290, 3499.9, 15999, 2450.5, 1890];

const availability: boolean[] = [true, true, false, true, false];

const productRows: [string, number, boolean][] = [
  ["Wireless mouse", 1290, true],
  ["Mechanical keyboard", 3499.9, true],
  ["Monitor 27\"", 15999, false],
  ["USB-C hub", 2450.5, true],
  ["Laptop stand", 1890, false],
];

const availableRows = productRows.filter(([, , isAvailable]) => isAvailable);

const labels: string[] = productRows.map(
  ([name, price]) => `${name} — ${price} руб.`
);

const availableTotal: number = availableRows.reduce(
  (sum, [, price]) => sum + price,
  0
);

function printStatistics(): void {
  console.log("=== Каталог товаров ===");
  productNames.forEach((name, index) => {
    const status = availability[index] ? "в наличии" : "нет в наличии";
    console.log(`${name} — ${prices[index]} руб. (${status})`);
  });

  console.log("\n=== Строки для вывода (map) ===");
  labels.forEach((label) => console.log(label));

  console.log("\n=== Доступные товары (filter) ===");
  availableRows.forEach(([name, price]) => {
    console.log(`${name} — ${price} руб.`);
  });

  console.log(
    `\nИтоговая стоимость доступных товаров (reduce): ${availableTotal} руб.`
  );
}

printStatistics();

function parsePrice(raw: string): number | null {
  const value = Number(raw);

  if (!Number.isFinite(value)) {
    console.log(`"${raw}" — не является конечным числом`);
    return null;
  }

  if (value < 0) {
    console.log(`"${raw}" — цена не может быть отрицательной`);
    return null;
  }

  return value;
}

console.log("\n=== Проверка числовых значений ===");
console.log(parsePrice("1500"));
console.log(parsePrice("not a price"));
console.log(parsePrice("-300"));
console.log(parsePrice("Infinity"));

function stopProgram(message: string): never {
  throw new Error(message);
}

type CatalogMode = "list" | "grid";
const currentMode: CatalogMode = "list";
console.log(`\nРежим отображения: ${currentMode}`);