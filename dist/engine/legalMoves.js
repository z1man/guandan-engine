"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getLegalMoves = getLegalMoves;
const combo_1 = require("./combo");
function getLegalMoves(state, player) {
    const moves = [{ kind: "Pass" }];
    const hand = state.hands[player];
    const ruleset = state.ruleset;
    if (player === state.leaderPlayer) {
        const combos = (0, combo_1.generateAllCombos)(hand, ruleset);
        for (const combo of combos)
            moves.push({ kind: "Play", combo });
        return moves;
    }
    if (!state.lastPlay) {
        const combos = (0, combo_1.generateAllCombos)(hand, ruleset);
        for (const combo of combos)
            moves.push({ kind: "Play", combo });
        return moves;
    }
    const lastCombo = state.lastPlay.combo;
    const combos = (0, combo_1.generateAllCombos)(hand, ruleset);
    for (const combo of combos) {
        if (combo.type !== lastCombo.type && combo.type !== "Bomb" && combo.type !== "JokerBomb")
            continue;
        if (ruleset.bombCanBeatNormal && combo.strength.kind === "bomb" && lastCombo.strength.kind === "normal") {
            moves.push({ kind: "Play", combo });
            continue;
        }
        if (combo.type === lastCombo.type && (0, combo_1.compareCombo)(combo, lastCombo) > 0) {
            moves.push({ kind: "Play", combo });
        }
    }
    return moves;
}
