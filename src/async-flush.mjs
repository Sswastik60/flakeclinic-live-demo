import { randomInt } from "node:crypto";

export class JobBuffer {
  constructor() {
    this.items = [];
    this.pending = null;
  }

  push(item) {
    const latencyMs = randomInt(5, 65);
    this.pending = new Promise((resolve) => {
      setTimeout(() => {
        this.items.push(item);
        resolve();
      }, latencyMs);
    });
  }

  snapshot() {
    return [...this.items];
  }
}
