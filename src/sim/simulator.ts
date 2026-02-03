import { GameState, Move, Ruleset } from "../engine/types";
import { createGame, deal, getHandsHash, applyMove } from "../engine/game";
import { RNG } from "../engine/rng";
import { Telemetry } from "../engine/telemetry";
import { getLegalMoves } from "../engine/legalMoves";
import { Bot } from "../bots/bot";
import { RandomBot } from "../bots/randomBot";
import { GreedyBot } from "../bots/greedyBot";
import { GameMetrics, createMetrics, updateMetrics, formatMetrics } from "./metrics";
import * as fs from "fs";
import * as path from "path";

export interface SimulatorOptions {
  games: number;
  seed?: number;
  ruleset?: Partial<Ruleset>;
  bots?: [Bot, Bot, Bot, Bot];
  outputTelemetry?: boolean;
}

export function simulate(options: SimulatorOptions): GameMetrics {
  const metrics = createMetrics();
  let globalSeed = options.seed || Math.floor(Math.random() * 0x7fffffff);
  
  for (let i = 0; i < options.games; i++) {
    const game = createGame(globalSeed + i, options.ruleset);
    const rng = new RNG(globalSeed + i);
    const telemetry = new Telemetry();
    
    deal(game, rng);
    telemetry.gameStart(game.seed);
    telemetry.dealDone(getHandsHash(game.hands));
    
    const bots = options.bots || [
      new RandomBot(globalSeed + i),
      new GreedyBot(globalSeed + i),
      new RandomBot(globalSeed + i + 1000),
      new GreedyBot(globalSeed + i + 2000)
    ];
    
    let turns = 0;
    
    while (!game.gameOver) {
      const player = game.currentPlayer;
      const legalMoves = getLegalMoves(game, player);
      const move = bots[player].chooseMove(game, legalMoves);
      
      applyMove(game, move, telemetry);
      turns++;
      
      if (turns > 10000) break;
    }
    
    updateMetrics(metrics, game.finishedOrder, turns);
    
    if (options.outputTelemetry && i === options.games - 1) {
      const reportsDir = path.join(process.cwd(), "reports");
      if (!fs.existsSync(reportsDir)) fs.mkdirSync(reportsDir, { recursive: true });
      fs.writeFileSync(path.join(reportsDir, "last-game-telemetry.json"), JSON.stringify(telemetry.dump(), null, 2));
    }
  }
  
  return metrics;
}

export function runSimulation(options: SimulatorOptions): void {
  console.log(`Starting simulation: ${options.games} games`);
  const start = Date.now();
  const metrics = simulate(options);
  console.log(`Completed in ${Date.now() - start}ms`);
  console.log("");
  console.log(formatMetrics(metrics));
}
