export interface TelemetryEvent {
    t: number;
    event: string;
    data?: any;
}
export declare class Telemetry {
    private events;
    private startTime;
    constructor();
    emit(event: string, data?: any): void;
    dump(): TelemetryEvent[];
    clear(): void;
    gameStart(seed: number): void;
    dealDone(handsHash: string): void;
    turnStart(player: number, leader: number, lastPlayType?: string): void;
    movePlay(player: number, comboType: string, cards: string[]): void;
    movePass(player: number): void;
    trickReset(newLeader: number): void;
    playerFinish(player: number, place: number): void;
    gameEnd(order: number[], team0Places: number[], team1Places: number[]): void;
}
