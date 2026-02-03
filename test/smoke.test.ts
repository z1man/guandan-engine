const { simulate } = require("../sim/simulator");
const { RandomBot } = require("../bots/randomBot");
const { GreedyBot } = require("../bots/greedyBot");

describe("Guandan Smoke Tests", () => {
  test("10 games should complete without errors", () => {
    expect(() => {
      simulate({ games: 10, seed: 12345 });
    }).not.toThrow();
  });
  
  test("deterministic: same seed should produce same results", () => {
    const seed = 99999;
    const games = 20;
    
    const metrics1 = simulate({ games, seed });
    const metrics2 = simulate({ games, seed });
    
    expect(metrics1.gamesPlayed).toBe(metrics2.gamesPlayed);
    expect(metrics1.team0Wins).toBe(metrics2.team0Wins);
    expect(metrics1.team1Wins).toBe(metrics2.team1Wins);
    expect(metrics1.totalTurns).toBe(metrics2.totalTurns);
  });
  
  test("different bots should produce different results", () => {
    const seed = 55555;
    const games = 30;
    
    const metricsRandom = simulate({
      games,
      seed,
      bots: [
        new RandomBot(seed),
        new RandomBot(seed + 1),
        new RandomBot(seed + 2),
        new RandomBot(seed + 3)
      ]
    });
    
    const metricsGreedy = simulate({
      games,
      seed,
      bots: [
        new GreedyBot(seed),
        new GreedyBot(seed + 1),
        new GreedyBot(seed + 2),
        new GreedyBot(seed + 3)
      ]
    });
    
    expect(metricsRandom.team0Wins).not.toBe(metricsGreedy.team0Wins);
  });
});
