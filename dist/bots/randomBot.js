"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RandomBot = void 0;
const rng_1 = require("../engine/rng");
class RandomBot {
    constructor(seed) {
        this.name = "RandomBot";
        this.rng = new rng_1.RNG(seed);
    }
    chooseMove(_game, legalMoves) {
        if (legalMoves.length === 0)
            return { kind: "Pass" };
        const idx = this.rng.nextInt(0, legalMoves.length - 1);
        return legalMoves[idx];
    }
    fork() {
        const child = new RandomBot(0);
        child.rng = this.rng.fork();
        return child;
    }
}
exports.RandomBot = RandomBot;
