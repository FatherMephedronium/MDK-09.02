export interface Product {
    id: number;
    name: string;
    price: number;
    available: boolean;
    category?: string;
}

export function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object"
        && value !== null
        && !Array.isArray(value);
}

export function isProduct(value: unknown): value is Product {
    if (!isRecord(value)) return false;

    return typeof value.id === "number"
        && Number.isInteger(value.id)
        && value.id > 0
        && typeof value.name === "string"
        && value.name.trim().length > 0
        && typeof value.price === "number"
        && Number.isFinite(value.price)
        && value.price >= 0
        && typeof value.available === "boolean"
        && (!("category" in value) || typeof value.category === "string");
}

export function isProductArray(value: unknown): value is Product[] {
    if (!Array.isArray(value)) return false;

    const entries: unknown[] = value;
    return entries.every(isProduct);
}