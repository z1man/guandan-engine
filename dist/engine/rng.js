"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RNG = void 0;
class RNG {
    constructor(seed = 0) { this.state = seed; }
    seed(value) { this.state = value; }
    next() {
        this.state = (this.state * 1103515245 + 12345) & 0x7fffffff;
        return this.state / 0x80000000;
    }
    nextInt(min, max) {
        return Math.floor(this.next() * (max - min + 1)) + min;
    }
    shuffle(array) {
        const result = [...array];
        for (let i = result.length - 1; i > 0; i--) {
            const j = this.nextInt(0, i);
            [result[i], result[j]] = [result[j], result[i]];
        }
        return result;
    }
    fork() {
        return new RNG(this.nextInt(0, 0x7fffffff));
    }
}
exports.RNG = RNG;
