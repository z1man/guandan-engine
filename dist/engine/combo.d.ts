import { Card, Combo, Ruleset } from "./types";
export declare function getCardRankValue(card: Card, _ruleset: Ruleset): number;
export declare function groupByRank(cards: Card[]): Map<string, Card[]>;
export declare function identifyCombo(cards: Card[], ruleset: Ruleset): Combo | null;
export declare function compareCombo(a: Combo, b: Combo): number;
export declare function generateAllCombos(hand: Card[], ruleset: Ruleset): Combo[];
