const productName: string = "Wireless mouse";
let unitPrice: number = 3000;
let quantity: number = 6;
const discountPercent = 23;

if (unitPrice <= 0) {
    console.log("Цена должна быть больше нуля");
} else if (quantity < 1) {
    console.log("Количество должно быть не меньше единицы");
} else {
    const subtotal = unitPrice * quantity;
    const total = subtotal * (1 - discountPercent / 100);

    const output = document.querySelector("#result");
    if (output !== null) {
        output.textContent =
            `${productName}: ${total} руб. (скидка ${discountPercent}%)`;
    }
    console.log(`${productName}: ${total} руб. (скидка ${discountPercent}%)`);
}