"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductCatalog = void 0;
class ProductCatalog {
    constructor(initialProducts = [], logger) {
        this.logger = logger;
        this.products = initialProducts.map(product => ({ ...product }));
    }
    static isValidPrice(price) {
        return Number.isFinite(price) && price >= 0;
    }
    getAll() {
        return this.products.map(product => ({ ...product }));
    }
    getById(id) {
        const found = this.products.find(product => product.id === id);
        return found ? { ...found } : undefined;
    }
    add(product) {
        const cleanName = product.name.trim();
        if (!cleanName) {
            this.logger?.log(`add rejected: empty name (id=${product.id})`);
            return false;
        }
        if (!ProductCatalog.isValidPrice(product.price)) {
            this.logger?.log(`add rejected: invalid price (id=${product.id})`);
            return false;
        }
        if (this.products.some(p => p.id === product.id)) {
            this.logger?.log(`add rejected: duplicate id=${product.id}`);
            return false;
        }
        this.products.push({ ...product, name: cleanName });
        this.logger?.log(`add ok: id=${product.id}`);
        return true;
    }
    updatePrice(id, price) {
        if (!ProductCatalog.isValidPrice(price)) {
            this.logger?.log(`updatePrice rejected: invalid price (id=${id})`);
            return false;
        }
        const product = this.products.find(p => p.id === id);
        if (!product) {
            this.logger?.log(`updatePrice rejected: id=${id} not found`);
            return false;
        }
        product.price = price;
        this.logger?.log(`updatePrice ok: id=${id} -> ${price}`);
        return true;
    }
    remove(id) {
        const index = this.products.findIndex(p => p.id === id);
        if (index === -1) {
            this.logger?.log(`remove rejected: id=${id} not found`);
            return false;
        }
        this.products.splice(index, 1);
        this.logger?.log(`remove ok: id=${id}`);
        return true;
    }
    getDisplayPrice(id) {
        const product = this.getById(id);
        return product ? product.price : undefined;
    }
}
exports.ProductCatalog = ProductCatalog;
