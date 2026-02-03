export declare class RNG {
    private state;
    constructor(seed?: number);
    seed(value: number): void;
    next(): number;
    nextInt(min: number, max: number): number;
    shuffle<T>(array: T[]): T[];
    fork(): RNG;
}
