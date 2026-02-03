import { Bot, GameState, Move } from "./bot";
export declare class GreedyBot implements Bot {
    name: string;
    private rng;
    constructor(seed: number);
    chooseMove(game: Readonly<GameState>, legalMoves: Move[]): Move;
    private evalCombo;
    fork(): GreedyBot;
}
