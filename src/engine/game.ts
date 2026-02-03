import { RNG } from "./rng";
import { Card, GameState, Ruleset, DeckId, Suit, getWinners, DEFAULT_RULESET } from "./types";
import { Telemetry } from "./telemetry";

export function createDeck(): Card[] {
  const deck: Card[] = [];
  const suits: Suit[] = ["S", "H", "D", "C"];
  const ranks = ["2","3","4","5","6","7","8","9","10","J","Q","K","A"];
  
  for (let deckId = 1; deckId <= 2; deckId++) {
    for (const suit of suits) {
      for (const rank of ranks) {
        deck.push({ id: `${deckId}-${suit}-${rank}`, suit, rank, deck: deckId as DeckId });
      }
    }
  }
  
  deck.push({ id: "1-J-BJ", suit: "J", rank: "BJ", deck: 1 });
  deck.push({ id: "1-J-RJ", suit: "J", rank: "RJ", deck: 1 });
  deck.push({ id: "2-J-BJ", suit: "J", rank: "BJ", deck: 2 });
  deck.push({ id: "2-J-RJ", suit: "J", rank: "RJ", deck: 2 });
  
  return deck;
}

export function getHandsHash(hands: Card[][]): string {
  const allCards = hands.flat().sort((a, b) => a.id.localeCompare(b.id));
  const str = allCards.map(c => c.id).join(",");
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return hash.toString(16);
}

export function createGame(seed: number, ruleset?: Partial<Ruleset>): GameState {
  return {
    hands: [[], [], [], []],
    currentPlayer: 0,
    leaderPlayer: 0,
    passed: [false, false, false, false],
    finishedOrder: [],
    gameOver: false,
    seed,
    ruleset: { ...DEFAULT_RULESET, ...ruleset }
  };
}

export function deal(state: GameState, rng: RNG): void {
  const deck = createDeck();
  const shuffled = rng.shuffle(deck);
  for (let i = 0; i < 4; i++) {
    state.hands[i] = shuffled.slice(i * 27, (i + 1) * 27);
    state.hands[i].sort((a, b) => a.id.localeCompare(b.id));
  }
}

export function applyMove(state: GameState, move: { kind: string; combo?: any }, telemetry?: Telemetry): void {
  if (state.gameOver) return;
  
  const player = state.currentPlayer;
  
  if (move.kind === "Pass") {
    state.passed[player] = true;
    telemetry?.movePass(player);
    
    if (state.passed.filter(p => p).length >= 3) {
      state.passed = [false, false, false, false];
      state.leaderPlayer = state.lastPlay!.player;
      telemetry?.trickReset(state.leaderPlayer);
    }
  } else if (move.kind === "Play" && move.combo) {
    const combo = move.combo;
    const hand = state.hands[player];
    
    for (const card of combo.cards) {
      const idx = hand.findIndex(c => c.id === card.id);
      if (idx >= 0) hand.splice(idx, 1);
    }
    
    state.lastPlay = { player, combo };
    state.passed[player] = true;
    state.leaderPlayer = player;
    telemetry?.movePlay(player, combo.type, combo.cards);
    
    if (hand.length === 0) {
      state.finishedOrder.push(player);
      telemetry?.playerFinish(player, state.finishedOrder.length);
    }
    
    if (state.passed.filter(p => p).length >= 3) {
      state.passed = [false, false, false, false];
      telemetry?.trickReset(state.leaderPlayer);
    }
    
    if (state.finishedOrder.length === 3) {
      state.gameOver = true;
      const result = getWinners(state);
      telemetry?.gameEnd(result.order, result.team0, result.team1);
    }
  }
  
  if (!state.gameOver) {
    let next = (player + 1) % 4;
    while (state.hands[next].length === 0 && !state.gameOver) {
      next = (next + 1) % 4;
    }
    state.currentPlayer = next;
  }
}
