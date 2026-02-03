"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GreedyBot = void 0;
const rng_1 = require("../engine/rng");
const combo_1 = require("../engine/combo");
class GreedyBot {
    constructor(seed) {
        this.name = "GreedyBot";
        this.rng = new rng_1.RNG(seed);
    }
    chooseMove(game, legalMoves) {
        if (legalMoves.length === 0)
            return { kind: "Pass" };
        const playMoves = legalMoves.filter(m => m.kind === "Play");
        if (playMoves.length === 0)
            return { kind: "Pass" };
        const player = game.currentPlayer;
        const isLeader = player === game.leaderPlayer;
        if (isLeader) {
            playMoves.sort((a, b) => this.evalCombo(a.combo) - this.evalCombo(b.combo));
            return playMoves[0];
        }
        else {
            if (!game.lastPlay)
                return playMoves[0]; // 第一轮，可以出任意牌
            const lastCombo = game.lastPlay.combo;
            const canBeat = playMoves.filter(m => {
                const c = m.combo;
                if (c.strength.kind === "bomb" && lastCombo.strength.kind === "normal")
                    return true;
                return c.type === lastCombo.type && (0, combo_1.compareCombo)(c, lastCombo) > 0;
            });
            if (canBeat.length > 0) {
                canBeat.sort((a, b) => this.evalCombo(a.combo) - this.evalCombo(b.combo));
                return canBeat[0];
            }
            return { kind: "Pass" };
        }
    }
    evalCombo(combo) {
        const typeOrder = { "Single": 1, "Pair": 2, "Triple": 3, "Straight": 4, "Bomb": 5, "JokerBomb": 6 };
        let value = (typeOrder[combo.type] || 0) * 1000 + combo.strength.primary;
        if (combo.strength.kind === "bomb")
            value += (combo.cards.length - 4) * 100;
        return value;
    }
    fork() {
        const child = new GreedyBot(0);
        child.rng = this.rng.fork();
        return child;
    }
}
exports.GreedyBot = GreedyBot;
