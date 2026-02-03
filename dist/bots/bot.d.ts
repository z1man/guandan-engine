import { GameState, Move, Combo } from "../engine/types";
export interface Bot {
    name: string;
    chooseMove(game: Readonly<GameState>, legalMoves: Move[]): Move;
}
export { GameState, Move, Combo };
