export interface TelemetryEvent { t: number; event: string; data?: any; }

export class Telemetry {
  private events: TelemetryEvent[] = [];
  private startTime: number;
  
  constructor() { this.startTime = Date.now(); }
  
  emit(event: string, data?: any): void {
    this.events.push({ t: Date.now() - this.startTime, event, data });
  }
  
  dump(): TelemetryEvent[] { return [...this.events]; }
  clear(): void { this.events = []; }
  
  gameStart(seed: number): void { this.emit("game_start", { seed }); }
  dealDone(handsHash: string): void { this.emit("deal_done", { handsHash }); }
  turnStart(player: number, leader: number, lastPlayType?: string): void {
    this.emit("turn_start", { player, leader, lastPlayType });
  }
  movePlay(player: number, comboType: string, cards: string[]): void {
    this.emit("move_play", { player, comboType, cards });
  }
  movePass(player: number): void { this.emit("move_pass", { player }); }
  trickReset(newLeader: number): void { this.emit("trick_reset", { newLeader }); }
  playerFinish(player: number, place: number): void {
    this.emit("player_finish", { player, place });
  }
  gameEnd(order: number[], team0Places: number[], team1Places: number[]): void {
    this.emit("game_end", { order, team0Places, team1Places });
  }
}
