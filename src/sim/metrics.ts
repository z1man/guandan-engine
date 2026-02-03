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

export function createMetrics(): GameMetrics {
  return {
    gamesPlayed: 0, team0Wins: 0, team1Wins: 0, totalTurns: 0,
    placeDistribution: [[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]],
    avgTurnsPerGame: 0, team0WinRate: 0, team1WinRate: 0
  };
}

export function updateMetrics(metrics: GameMetrics, order: number[], turns: number): void {
  metrics.gamesPlayed++;
  metrics.totalTurns += turns;
  
  for (let i = 0; i < Math.min(order.length, 4); i++) {
    const player = order[i];
    if (player >= 0 && player < 4 && i < 4) {
      metrics.placeDistribution[player][i]++;
    }
  }
  
  const team0Order = order.filter(p => p === 0 || p === 2);
  const team1Order = order.filter(p => p === 1 || p === 3);
  
  if (team0Order[0] < team1Order[0]) metrics.team0Wins++;
  else metrics.team1Wins++;
  
  metrics.avgTurnsPerGame = metrics.totalTurns / metrics.gamesPlayed;
  metrics.team0WinRate = metrics.team0Wins / metrics.gamesPlayed;
  metrics.team1WinRate = metrics.team1Wins / metrics.gamesPlayed;
}

export function formatMetrics(metrics: GameMetrics): string {
  const lines = [
    "=".repeat(50),
    "Guandan Simulation Results",
    "=".repeat(50),
    `Games Played: ${metrics.gamesPlayed}`,
    `Team0 (0 & 2) Win Rate: ${(metrics.team0WinRate * 100).toFixed(2)}%`,
    `Team1 (1 & 3) Win Rate: ${(metrics.team1WinRate * 100).toFixed(2)}%`,
    `Average Turns per Game: ${metrics.avgTurnsPerGame.toFixed(2)}`,
    "",
    "Place Distribution:"
  ];
  
  for (let p = 0; p < 4; p++) {
    const d = metrics.placeDistribution[p];
    lines.push(`  Player ${p}: 1st=${d[0]}, 2nd=${d[1]}, 3rd=${d[2]}, 4th=${d[3]}`);
  }
  lines.push("=".repeat(50));
  
  return lines.join("\n");
}
