"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.simulate = simulate;
exports.runSimulation = runSimulation;
const game_1 = require("../engine/game");
const rng_1 = require("../engine/rng");
const telemetry_1 = require("../engine/telemetry");
const legalMoves_1 = require("../engine/legalMoves");
const randomBot_1 = require("../bots/randomBot");
const greedyBot_1 = require("../bots/greedyBot");
const metrics_1 = require("./metrics");
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
function simulate(options) {
    const metrics = (0, metrics_1.createMetrics)();
    let globalSeed = options.seed || Math.floor(Math.random() * 0x7fffffff);
    for (let i = 0; i < options.games; i++) {
        const game = (0, game_1.createGame)(globalSeed + i, options.ruleset);
        const rng = new rng_1.RNG(globalSeed + i);
        const telemetry = new telemetry_1.Telemetry();
        (0, game_1.deal)(game, rng);
        telemetry.gameStart(game.seed);
        telemetry.dealDone((0, game_1.getHandsHash)(game.hands));
        const bots = options.bots || [
            new randomBot_1.RandomBot(globalSeed + i),
            new greedyBot_1.GreedyBot(globalSeed + i),
            new randomBot_1.RandomBot(globalSeed + i + 1000),
            new greedyBot_1.GreedyBot(globalSeed + i + 2000)
        ];
        let turns = 0;
        while (!game.gameOver) {
            const player = game.currentPlayer;
            const legalMoves = (0, legalMoves_1.getLegalMoves)(game, player);
            const move = bots[player].chooseMove(game, legalMoves);
            (0, game_1.applyMove)(game, move, telemetry);
            turns++;
            if (turns > 10000)
                break;
        }
        (0, metrics_1.updateMetrics)(metrics, game.finishedOrder, turns);
        if (options.outputTelemetry && i === options.games - 1) {
            const reportsDir = path.join(process.cwd(), "reports");
            if (!fs.existsSync(reportsDir))
                fs.mkdirSync(reportsDir, { recursive: true });
            fs.writeFileSync(path.join(reportsDir, "last-game-telemetry.json"), JSON.stringify(telemetry.dump(), null, 2));
        }
    }
    return metrics;
}
function runSimulation(options) {
    console.log(`Starting simulation: ${options.games} games`);
    const start = Date.now();
    const metrics = simulate(options);
    console.log(`Completed in ${Date.now() - start}ms`);
    console.log("");
    console.log((0, metrics_1.formatMetrics)(metrics));
}
