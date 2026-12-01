"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const catalog_1 = require("./catalog");
const discounted_1 = require("./discounted");
const exporter_1 = require("./exporter");
const logger_1 = require("./logger");
const initial = [
    { id: 1, name: "Keyboard", price: 4500, stock: 10, category: "Input" },
    { id: 2, name: "Mouse", price: 1200, stock: 25 },
];
const logger = new logger_1.ConsoleLogger();
const catalog = new catalog_1.ProductCatalog(initial, logger);
console.log("=== 1. Добавление с новым id ===");
console.log(catalog.add({ id: 3, name: "Monitor", price: 15000, stock: 5 })); // true
console.log("=== 2. Повторный id ===");
console.log(catalog.add({ id: 1, name: "Dup", price: 100, stock: 1 })); // false
console.log("=== 3. Поиск отсутствующего ===");
console.log(catalog.getById(99)); // undefined
console.log("=== 4. Отрицательная цена ===");
console.log(catalog.updatePrice(1, -10)); // false
console.log("=== 5. NaN ===");
console.log(catalog.updatePrice(1, NaN)); // false
console.log("=== 6. Цена у отсутствующего ===");
console.log(catalog.updatePrice(99, 100)); // false
console.log("=== 7. Корректное изменение ===");
console.log(catalog.updatePrice(1, 5000)); // true
console.log("=== 8. Удаление ===");
console.log(catalog.remove(2)); // true
console.log(catalog.remove(2)); // false
console.log("=== 9. Пустое имя ===");
console.log(catalog.add({ id: 4, name: "   ", price: 100, stock: 1 })); // false
console.log("=== 10. Наследник со скидкой ===");
const discounted = new discounted_1.DiscountedProductCatalog([{ id: 10, name: "Laptop", price: 100000, stock: 3 }], 10);
console.log(discounted.getDisplayPrice(10)); // 90000
console.log(discounted.getDisplayPrice(99)); // undefined
console.log("=== 11. Экспорт ===");
const exporter = new exporter_1.JsonCatalogExporter(catalog);
console.log(exporter.export());
console.log("=== 12. Изоляция состояния ===");
const list = catalog.getAll();
list.push({ id: 777, name: "Hack", price: 0, stock: 0 });
console.log(catalog.getById(777)); // undefined — внутренний массив не изменился
