"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DEFAULT_RULESET = void 0;
exports.isRoundOver = isRoundOver;
exports.getWinners = getWinners;
exports.DEFAULT_RULESET = {
    bombCanBeatNormal: true,
    levelRank: null,
    wildcards: { enabled: false },
    straightMinLength: 5
};
function isRoundOver(state) {
    return state.passed.filter(p => p).length >= 3 || state.finishedOrder.length === 4;
}
function getWinners(state) {
    const order = [...state.finishedOrder];
    const remaining = [0, 1, 2, 3].filter(i => !order.includes(i));
    order.push(...remaining);
    const getPlace = (p) => order.indexOf(p) + 1;
    const team0 = [0, 2].map(getPlace).sort((a, b) => a - b);
    const team1 = [1, 3].map(getPlace).sort((a, b) => a - b);
    return { order, team0, team1, winner: team0[0] < team1[0] ? 0 : 1 };
}
