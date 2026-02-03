import { Bot, GameState, Move, Combo } from "./bot";
import { RNG } from "../engine/rng";
import { compareCombo } from "../engine/combo";

export class GreedyBot implements Bot {
  name = "GreedyBot";
  private rng: RNG;
  
  constructor(seed: number) { this.rng = new RNG(seed); }
  
  chooseMove(game: Readonly<GameState>, legalMoves: Move[]): Move {
    if (legalMoves.length === 0) return { kind: "Pass" };
    
    const playMoves = legalMoves.filter(m => m.kind === "Play");
    if (playMoves.length === 0) return { kind: "Pass" };
    
    const player = game.currentPlayer;
    const isLeader = player === game.leaderPlayer;
    
    if (isLeader) {
      playMoves.sort((a, b) => this.evalCombo(a.combo!) - this.evalCombo(b.combo!));
      return playMoves[0];
    } else {
      if (!game.lastPlay) return playMoves[0]; // 第一轮，可以出任意牌
      const lastCombo = game.lastPlay.combo;
      const canBeat = playMoves.filter(m => {
        const c = m.combo!;
        if (c.strength.kind === "bomb" && lastCombo.strength.kind === "normal") return true;
        return c.type === lastCombo.type && compareCombo(c, lastCombo) > 0;
      });
      
      if (canBeat.length > 0) {
        canBeat.sort((a, b) => this.evalCombo(a.combo!) - this.evalCombo(b.combo!));
        return canBeat[0];
      }
      return { kind: "Pass" };
    }
  }
  
  private evalCombo(combo: Combo): number {
    const typeOrder: Record<string, number> = { "Single": 1, "Pair": 2, "Triple": 3, "Straight": 4, "Bomb": 5, "JokerBomb": 6 };
    let value = (typeOrder[combo.type] || 0) * 1000 + combo.strength.primary;
    if (combo.strength.kind === "bomb") value += (combo.cards.length - 4) * 100;
    return value;
  }
  
  fork(): GreedyBot {
    const child = new GreedyBot(0);
    child.rng = this.rng.fork();
    return child;
  }
}
