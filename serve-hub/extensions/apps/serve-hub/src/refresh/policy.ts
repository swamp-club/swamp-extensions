// When the app refetches the member list: every 30 s while it is visible, never
// while hidden, and at once when the record type changes.

export const POLL_INTERVAL_MS = 30_000;

export interface Clock {
  setInterval(fn: () => void, ms: number): unknown;
  clearInterval(handle: unknown): void;
}

const realClock: Clock = {
  setInterval: (fn, ms) => globalThis.setInterval(fn, ms),
  clearInterval: (handle) =>
    globalThis.clearInterval(handle as ReturnType<typeof setInterval>),
};

export class RefreshPolicy {
  #refresh: () => void;
  #clock: Clock;
  #timer: unknown = null;
  /** null until the host first says; the first load is the caller's. */
  #visible: boolean | null = null;
  #missed = false;
  #disposed = false;

  constructor(refresh: () => void, clock: Clock = realClock) {
    this.#refresh = refresh;
    this.#clock = clock;
  }

  setVisible(visible: boolean): void {
    if (this.#disposed || visible === this.#visible) return;
    const wasHidden = this.#visible === false;
    this.#visible = visible;
    if (!visible) {
      this.#stop();
      return;
    }
    // coming back: what was missed while hidden is fetched once, now
    if (wasHidden || this.#missed) {
      this.#missed = false;
      this.#refresh();
    }
    this.#start();
  }

  /** A swamp/serve-member record changed. */
  dataChanged(): void {
    if (this.#disposed) return;
    if (this.#visible === false) {
      this.#missed = true;
      return;
    }
    this.#refresh();
    // the poll counts from the last fetch
    if (this.#timer !== null) {
      this.#stop();
      this.#start();
    }
  }

  dispose(): void {
    this.#disposed = true;
    this.#stop();
  }

  get polling(): boolean {
    return this.#timer !== null;
  }

  #start(): void {
    if (this.#timer !== null) return;
    this.#timer = this.#clock.setInterval(
      () => this.#refresh(),
      POLL_INTERVAL_MS,
    );
  }

  #stop(): void {
    if (this.#timer === null) return;
    this.#clock.clearInterval(this.#timer);
    this.#timer = null;
  }
}
