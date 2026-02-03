import { Bot, GameState, Move } from "./bot";
import { RNG } from "../engine/rng";

export class RandomBot implements Bot {
  name = "RandomBot";
  private rng: RNG;
  
  constructor(seed: number) { this.rng = new RNG(seed); }
  
  chooseMove(_game: Readonly<GameState>, legalMoves: Move[]): Move {
    if (legalMoves.length === 0) return { kind: "Pass" };
    const idx = this.rng.nextInt(0, legalMoves.length - 1);
    return legalMoves[idx];
  }
  
  fork(): RandomBot {
    const child = new RandomBot(0);
    child.rng = this.rng.fork();
    return child;
  }
}
