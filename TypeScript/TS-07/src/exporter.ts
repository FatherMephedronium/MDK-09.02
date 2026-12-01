import { ProductCatalog } from "./catalog";

export abstract class CatalogExporter {
    constructor(protected catalog: ProductCatalog) {}

    abstract export(): string;
}

export class JsonCatalogExporter extends CatalogExporter {
    override export(): string {
        return JSON.stringify(this.catalog.getAll(), null, 2);
    }
}