import { GameState, Move, Ruleset } from "./types";
import { generateAllCombos, compareCombo } from "./combo";

export function getLegalMoves(state: GameState, player: number): Move[] {
  const moves: Move[] = [{ kind: "Pass" }];
  const hand = state.hands[player];
  const ruleset = state.ruleset;
  
  if (player === state.leaderPlayer) {
    const combos = generateAllCombos(hand, ruleset);
    for (const combo of combos) moves.push({ kind: "Play", combo });
    return moves;
  }
  
  if (!state.lastPlay) {
    const combos = generateAllCombos(hand, ruleset);
    for (const combo of combos) moves.push({ kind: "Play", combo });
    return moves;
  }
  
  const lastCombo = state.lastPlay.combo;
  const combos = generateAllCombos(hand, ruleset);
  
  for (const combo of combos) {
    if (combo.type !== lastCombo.type && combo.type !== "Bomb" && combo.type !== "JokerBomb") continue;
    
    if (ruleset.bombCanBeatNormal && combo.strength.kind === "bomb" && lastCombo.strength.kind === "normal") {
      moves.push({ kind: "Play", combo });
      continue;
    }
    
    if (combo.type === lastCombo.type && compareCombo(combo, lastCombo) > 0) {
      moves.push({ kind: "Play", combo });
    }
  }
  
  return moves;
}
