export class RNG {
  private state: number;
  constructor(seed: number = 0) { this.state = seed; }
  seed(value: number): void { this.state = value; }
  next(): number {
    this.state = (this.state * 1103515245 + 12345) & 0x7fffffff;
    return this.state / 0x80000000;
  }
  nextInt(min: number, max: number): number {
    return Math.floor(this.next() * (max - min + 1)) + min;
  }
  shuffle<T>(array: T[]): T[] {
    const result = [...array];
    for (let i = result.length - 1; i > 0; i--) {
      const j = this.nextInt(0, i);
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }
  fork(): RNG {
    return new RNG(this.nextInt(0, 0x7fffffff));
  }
}
