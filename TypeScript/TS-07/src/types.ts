export interface Product {
    readonly id: number;
    name: string;
    price: number;
    stock: number;
    category?: string;
}

export interface ProductCatalogContract {
    getAll(): Product[];
    getById(id: number): Product | undefined;
    add(product: Product): boolean;
    updatePrice(id: number, price: number): boolean;
    remove(id: number): boolean;
}