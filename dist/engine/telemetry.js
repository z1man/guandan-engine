"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Telemetry = void 0;
class Telemetry {
    constructor() {
        this.events = [];
        this.startTime = Date.now();
    }
    emit(event, data) {
        this.events.push({ t: Date.now() - this.startTime, event, data });
    }
    dump() { return [...this.events]; }
    clear() { this.events = []; }
    gameStart(seed) { this.emit("game_start", { seed }); }
    dealDone(handsHash) { this.emit("deal_done", { handsHash }); }
    turnStart(player, leader, lastPlayType) {
        this.emit("turn_start", { player, leader, lastPlayType });
    }
    movePlay(player, comboType, cards) {
        this.emit("move_play", { player, comboType, cards });
    }
    movePass(player) { this.emit("move_pass", { player }); }
    trickReset(newLeader) { this.emit("trick_reset", { newLeader }); }
    playerFinish(player, place) {
        this.emit("player_finish", { player, place });
    }
    gameEnd(order, team0Places, team1Places) {
        this.emit("game_end", { order, team0Places, team1Places });
    }
}
exports.Telemetry = Telemetry;
