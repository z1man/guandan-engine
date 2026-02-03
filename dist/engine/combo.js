"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCardRankValue = getCardRankValue;
exports.groupByRank = groupByRank;
exports.identifyCombo = identifyCombo;
exports.compareCombo = compareCombo;
exports.generateAllCombos = generateAllCombos;
const RANK_ORDER = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];
const RANK_VALUE = {
    "2": 2, "3": 3, "4": 4, "5": 5, "6": 6, "7": 7, "8": 8, "9": 9, "10": 10, "J": 11, "Q": 12, "K": 13, "A": 14, "BJ": 15, "RJ": 16
};
function getCardRankValue(card, _ruleset) {
    return RANK_VALUE[card.rank] || 0;
}
function groupByRank(cards) {
    const groups = new Map();
    for (const card of cards) {
        const key = card.rank;
        if (!groups.has(key))
            groups.set(key, []);
        groups.get(key).push(card);
    }
    return groups;
}
function identifyCombo(cards, ruleset) {
    if (cards.length === 0)
        return null;
    // JokerBomb
    if (cards.length === 4 && cards.every(c => c.suit === "J")) {
        return { type: "JokerBomb", cards: [...cards], strength: { kind: "bomb", primary: 100, secondary: 4 } };
    }
    const groups = groupByRank(cards);
    // Single
    if (cards.length === 1) {
        return { type: "Single", cards: [...cards], strength: { kind: "normal", primary: getCardRankValue(cards[0], ruleset) } };
    }
    // Pair
    if (cards.length === 2 && groups.size === 1) {
        return { type: "Pair", cards: [...cards], strength: { kind: "normal", primary: getCardRankValue(cards[0], ruleset) } };
    }
    // Triple
    if (cards.length === 3 && groups.size === 1) {
        return { type: "Triple", cards: [...cards], strength: { kind: "normal", primary: getCardRankValue(cards[0], ruleset) } };
    }
    // Bomb
    if (groups.size === 1 && cards.length >= 4) {
        const isJoker = cards[0].rank === "BJ" || cards[0].rank === "RJ";
        return { type: "Bomb", cards: [...cards], strength: { kind: "bomb", primary: isJoker ? 100 : getCardRankValue(cards[0], ruleset), secondary: cards.length } };
    }
    // Straight
    const minLen = ruleset.straightMinLength || 5;
    if (cards.length >= minLen && groups.size === cards.length) {
        const nonJokers = cards.filter(c => c.suit !== "J");
        if (nonJokers.length === cards.length) {
            const sorted = [...nonJokers].sort((a, b) => getCardRankValue(a, ruleset) - getCardRankValue(b, ruleset));
            let isStraight = true;
            for (let i = 1; i < sorted.length; i++) {
                const prevIdx = RANK_ORDER.indexOf(sorted[i - 1].rank);
                const currIdx = RANK_ORDER.indexOf(sorted[i].rank);
                if (currIdx !== prevIdx + 1) {
                    isStraight = false;
                    break;
                }
            }
            if (isStraight) {
                return { type: "Straight", cards: [...cards], strength: { kind: "normal", primary: getCardRankValue(sorted[sorted.length - 1], ruleset) } };
            }
        }
    }
    return null;
}
function compareCombo(a, b) {
    if (a.strength.kind !== b.strength.kind) {
        return a.strength.kind === "bomb" ? 1 : -1;
    }
    if (a.strength.primary !== b.strength.primary) {
        return a.strength.primary > b.strength.primary ? 1 : -1;
    }
    if (a.strength.kind === "bomb") {
        const aLen = a.strength.secondary || a.cards.length;
        const bLen = b.strength.secondary || b.cards.length;
        return aLen > bLen ? 1 : -1;
    }
    return 0;
}
function generateAllCombos(hand, ruleset) {
    const combos = [];
    const groups = groupByRank(hand);
    for (const card of hand) {
        const c = identifyCombo([card], ruleset);
        if (c)
            combos.push(c);
    }
    for (const [, cards] of groups) {
        if (cards.length >= 2) {
            const c = identifyCombo(cards.slice(0, 2), ruleset);
            if (c)
                combos.push(c);
        }
        if (cards.length >= 3) {
            const c = identifyCombo(cards.slice(0, 3), ruleset);
            if (c)
                combos.push(c);
        }
        for (let n = 4; n <= cards.length; n++) {
            const c = identifyCombo(cards.slice(0, n), ruleset);
            if (c)
                combos.push(c);
        }
    }
    const nonJokers = hand.filter(c => c.suit !== "J");
    const minLen = ruleset.straightMinLength || 5;
    for (let len = minLen; len <= Math.min(12, nonJokers.length); len++) {
        const sorted = [...nonJokers].sort((a, b) => getCardRankValue(b, ruleset) - getCardRankValue(a, ruleset));
        for (let i = 0; i <= sorted.length - len; i++) {
            const segment = sorted.slice(i, i + len);
            let isConsecutive = true;
            for (let j = 1; j < segment.length; j++) {
                if (getCardRankValue(segment[j - 1], ruleset) !== getCardRankValue(segment[j], ruleset) + 1) {
                    isConsecutive = false;
                    break;
                }
            }
            if (isConsecutive) {
                const c = identifyCombo(segment, ruleset);
                if (c)
                    combos.push(c);
            }
        }
    }
    const jokers = hand.filter(c => c.suit === "J");
    if (jokers.length === 4) {
        const c = identifyCombo(jokers, ruleset);
        if (c)
            combos.push(c);
    }
    return combos;
}
