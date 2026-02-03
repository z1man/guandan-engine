import { Bot, GameState, Move } from "./bot";
export declare class RandomBot implements Bot {
    name: string;
    private rng;
    constructor(seed: number);
    chooseMove(_game: Readonly<GameState>, legalMoves: Move[]): Move;
    fork(): RandomBot;
}
