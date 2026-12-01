"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SilentLogger = exports.ConsoleLogger = void 0;
class ConsoleLogger {
    log(message) {
        console.log(`[catalog] ${message}`);
    }
}
exports.ConsoleLogger = ConsoleLogger;
class SilentLogger {
    log(_message) {
    }
}
exports.SilentLogger = SilentLogger;
