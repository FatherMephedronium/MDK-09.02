"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DiscountedProductCatalog = void 0;
const catalog_1 = require("./catalog");
class DiscountedProductCatalog extends catalog_1.ProductCatalog {
    constructor(initialProducts = [], discountPercent = 0, logger) {
        super(initialProducts, logger);
        this.discountPercent = discountPercent;
    }
    getDisplayPrice(id) {
        const basePrice = super.getDisplayPrice(id);
        if (basePrice === undefined)
            return undefined;
        return basePrice * (1 - this.discountPercent / 100);
    }
}
exports.DiscountedProductCatalog = DiscountedProductCatalog;
