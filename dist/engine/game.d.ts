import { RNG } from "./rng";
import { Card, GameState, Ruleset } from "./types";
import { Telemetry } from "./telemetry";
export declare function createDeck(): Card[];
export declare function getHandsHash(hands: Card[][]): string;
export declare function createGame(seed: number, ruleset?: Partial<Ruleset>): GameState;
export declare function deal(state: GameState, rng: RNG): void;
export declare function applyMove(state: GameState, move: {
    kind: string;
    combo?: any;
}, telemetry?: Telemetry): void;
