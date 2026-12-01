type ProductId = number;

interface SupplierContact {
    email?: string;
    phone?: string;
}

interface Supplier {
    name: string;
    country: string;
    contact?: SupplierContact;
}

interface Product {
    readonly id: ProductId;
    name: string;
    category: string;
    price: number;
    isAvailable: boolean;
    tags: string[];
    supplier: Supplier;
    description?: string;
}

interface DigitalProduct extends Product {
    downloadUrl: string;
    fileSizeMb: number;
}

const products: Product[] = [
    {
        id: 1,
        name: "Monitor",
        category: "displays",
        price: 12990,
        isAvailable: true,
        tags: ["office", "4k"],
        supplier: {
            name: "ViewTech",
            country: "Poland",
            contact: { email: "sales@viewtech.pl", phone: "+48 123 456 789" }
        },
        description: "27-inch 4K monitor"
    },
    {
        id: 2,
        name: "Mouse",
        category: "peripherals",
        price: 1490,
        isAvailable: true,
        tags: ["wireless", "office"],
        supplier: {
            name: "InputPro",
            country: "Germany",
            contact: { email: "info@inputpro.de" }
        }
    },
    {
        id: 3,
        name: "Keyboard",
        category: "peripherals",
        price: 4590,
        isAvailable: false,
        tags: ["mechanical", "rgb"],
        supplier: {
            name: "KeyWorks",
            country: "Netherlands"
        }
    },
    {
        id: 4,
        name: "Webcam",
        category: "video",
        price: 3290,
        isAvailable: true,
        tags: ["streaming", "hd"],
        supplier: {
            name: "VisionLine",
            country: "USA",
            contact: { phone: "+1 555 0100" }
        },
        description: "1080p webcam with autofocus"
    },
    {
        id: 5,
        name: "USB Hub",
        category: "accessories",
        price: 990,
        isAvailable: false,
        tags: ["usb-c", "portable"],
        supplier: {
            name: "ConnectAll",
            country: "China"
        }
    },
    {
        id: 6,
        name: "Laptop Stand",
        category: "accessories",
        price: 2190,
        isAvailable: true,
        tags: ["aluminum", "ergonomic"],
        supplier: {
            name: "DeskMate",
            country: "Poland",
            contact: { email: "hello@deskmate.pl" }
        },
        description: "Adjustable aluminum stand"
    }
];

const ebook: DigitalProduct = {
    id: 501,
    name: "TypeScript Guide",
    category: "ebooks",
    price: 990,
    isAvailable: true,
    tags: ["typescript", "guide"],
    supplier: {
        name: "DevPress",
        country: "UK",
        contact: { email: "support@devpress.co.uk" }
    },
    description: "Practical TypeScript handbook",
    downloadUrl: "/files/ts-guide.pdf",
    fileSizeMb: 12
};

const availableProducts: Product[] = products.filter(
    (product) => product.isAvailable
);
console.log("Доступные товары:", availableProducts);

const productNames: string[] = products.map((product) => product.name);
console.log("Названия товаров:", productNames);

function findProductById(id: ProductId): Product | undefined {
    return products.find((product) => product.id === id);
}

const found = findProductById(3);
if (found !== undefined) {
    console.log("Найден товар:", found.name);
} else {
    console.log("Товар с таким id не найден");
}

function printDescription(product: Product): void {
    if (product.description !== undefined) {
        console.log(`Описание "${product.name}": ${product.description}`);
    } else {
        console.log(`У товара "${product.name}" нет описания`);
    }
}
products.forEach(printDescription);

function printSupplierEmail(product: Product): void {
    const contact = product.supplier.contact;
    if (contact !== undefined && contact.email !== undefined) {
        console.log(`${product.name}: email поставщика — ${contact.email}`);
    } else {
        console.log(`${product.name}: email поставщика недоступен`);
    }
}
products.forEach(printSupplierEmail);

if (products[0] !== undefined) {
    products[0].price = 11990;
}

interface HasName {
    name: string;
}

const userWithAge = { name: "Alex", age: 21 };
const named: HasName = userWithAge;
console.log(named.name);

interface Warehouse {
    id: number;
    address: string;
    supplier: Supplier;
}

const firstProduct = products[0];
if (firstProduct === undefined) {
    throw new Error("Каталог пуст");
}

const warehouse: Warehouse = {
    id: 10,
    address: "ul. Magazynowa 5, Warszawa",
    supplier: firstProduct.supplier
};
console.log("Склад:", warehouse);

console.log("Цифровой товар:", ebook.name, ebook.downloadUrl, `${ebook.fileSizeMb} MB`);