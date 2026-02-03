#!/usr/bin/env node
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const simulator_js_1 = require("./sim/simulator.js");
function parseArgs() {
    const args = { games: 100, seed: Date.now() };
    const argv = process.argv.slice(2);
    for (let i = 0; i < argv.length; i++) {
        const arg = argv[i];
        if (arg === "--games" || arg === "-n") {
            args.games = parseInt(argv[++i]) || 100;
        }
        else if (arg === "--seed" || arg === "-s") {
            args.seed = parseInt(argv[++i]);
        }
        else if (arg === "--output-telemetry") {
            args.outputTelemetry = true;
        }
        else if (arg === "--help" || arg === "-h") {
            args.help = true;
        }
    }
    return args;
}
function main() {
    const args = parseArgs();
    if (args.help) {
        console.log(`
Guandan Engine Simulator

Usage: npm run sim -- [options]

Options:
  --games, -n <num>   Number of games to simulate (default: 100)
  --seed, -s <num>    Random seed (default: random)
  --output-telemetry  Output last game telemetry to reports/
  --help, -h          Show this help

Examples:
  npm run sim -- --games 1000 --seed 123
  npm run sim -- -n 100 --output-telemetry
`);
        process.exit(0);
    }
    (0, simulator_js_1.runSimulation)({
        games: args.games || 100,
        seed: args.seed,
        outputTelemetry: args.outputTelemetry
    });
}
main();
