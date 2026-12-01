"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JsonCatalogExporter = exports.CatalogExporter = void 0;
class CatalogExporter {
    constructor(catalog) {
        this.catalog = catalog;
    }
}
exports.CatalogExporter = CatalogExporter;
class JsonCatalogExporter extends CatalogExporter {
    export() {
        return JSON.stringify(this.catalog.getAll(), null, 2);
    }
}
exports.JsonCatalogExporter = JsonCatalogExporter;
