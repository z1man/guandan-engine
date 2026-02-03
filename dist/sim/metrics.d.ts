export interface GameMetrics {
    gamesPlayed: number;
    team0Wins: number;
    team1Wins: number;
    totalTurns: number;
    placeDistribution: number[][];
    avgTurnsPerGame: number;
    team0WinRate: number;
    team1WinRate: number;
}
export declare function createMetrics(): GameMetrics;
export declare function updateMetrics(metrics: GameMetrics, order: number[], turns: number): void;
export declare function formatMetrics(metrics: GameMetrics): string;
