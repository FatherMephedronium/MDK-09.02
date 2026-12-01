import { ProductCatalog } from "./catalog";
import { Product } from "./types";
import { Logger } from "./logger";

export class DiscountedProductCatalog extends ProductCatalog {
    constructor(
        initialProducts: Product[] = [],
        private discountPercent: number = 0,
        logger?: Logger
    ) {
        super(initialProducts, logger);
    }

    override getDisplayPrice(id: number): number | undefined {
        const basePrice = super.getDisplayPrice(id);
        if (basePrice === undefined) return undefined;
        return basePrice * (1 - this.discountPercent / 100);
    }
}