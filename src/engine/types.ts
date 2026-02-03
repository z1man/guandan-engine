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
  strength: { kind: "normal" | "bomb"; primary: number; secondary?: number; };
}

export type MoveKind = "Play" | "Pass";
export interface Move { kind: MoveKind; combo?: Combo; }

export interface Ruleset {
  bombCanBeatNormal?: boolean;
  levelRank?: number | null;
  wildcards?: { enabled: boolean; wildRanks?: Rank[]; wildSuits?: Suit[]; };
  straightMinLength?: number;
}

export const DEFAULT_RULESET: Ruleset = {
  bombCanBeatNormal: true,
  levelRank: null,
  wildcards: { enabled: false },
  straightMinLength: 5
};

export interface GameState {
  hands: Card[][];
  currentPlayer: number;
  leaderPlayer: number;
  lastPlay?: { player: number; combo: Combo };
  passed: boolean[];
  finishedOrder: number[];
  gameOver: boolean;
  seed: number;
  ruleset: Ruleset;
}

export function isRoundOver(state: GameState): boolean {
  return state.passed.filter(p => p).length >= 3 || state.finishedOrder.length === 4;
}

export interface GameResult {
  order: number[];
  team0: number[];
  team1: number[];
  winner: 0 | 1;
}

export function getWinners(state: GameState): GameResult {
  const order = [...state.finishedOrder];
  const remaining = [0,1,2,3].filter(i => !order.includes(i));
  order.push(...remaining);
  const getPlace = (p: number) => order.indexOf(p) + 1;
  const team0 = [0,2].map(getPlace).sort((a,b)=>a-b);
  const team1 = [1,3].map(getPlace).sort((a,b)=>a-b);
  return { order, team0, team1, winner: team0[0] < team1[0] ? 0 : 1 };
}
