export type Suit = "S" | "H" | "D" | "C" | "J";
export type Rank = string;
export type DeckId = 1 | 2;
export interface Card {
    id: string;
    suit: Suit;
    rank: Rank;
    deck: DeckId;
}
export type ComboType = "Single" | "Pair" | "Triple" | "Straight" | "Bomb" | "JokerBomb";
export interface Combo {
    type: ComboType;
    cards: Card[];
    strength: {
        kind: "normal" | "bomb";
        primary: number;
        secondary?: number;
    };
}
export type MoveKind = "Play" | "Pass";
export interface Move {
    kind: MoveKind;
    combo?: Combo;
}
export interface Ruleset {
    bombCanBeatNormal?: boolean;
    levelRank?: number | null;
    wildcards?: {
        enabled: boolean;
        wildRanks?: Rank[];
        wildSuits?: Suit[];
    };
    straightMinLength?: number;
}
export declare const DEFAULT_RULESET: Ruleset;
export interface GameState {
    hands: Card[][];
    currentPlayer: number;
    leaderPlayer: number;
    lastPlay?: {
        player: number;
        combo: Combo;
    };
    passed: boolean[];
    finishedOrder: number[];
    gameOver: boolean;
    seed: number;
    ruleset: Ruleset;
}
export declare function isRoundOver(state: GameState): boolean;
export interface GameResult {
    order: number[];
    team0: number[];
    team1: number[];
    winner: 0 | 1;
}
export declare function getWinners(state: GameState): GameResult;
