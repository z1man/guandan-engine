import { Ruleset } from "../engine/types";
import { Bot } from "../bots/bot";
import { GameMetrics } from "./metrics";
export interface SimulatorOptions {
    games: number;
    seed?: number;
    ruleset?: Partial<Ruleset>;
    bots?: [Bot, Bot, Bot, Bot];
    outputTelemetry?: boolean;
}
export declare function simulate(options: SimulatorOptions): GameMetrics;
export declare function runSimulation(options: SimulatorOptions): void;
