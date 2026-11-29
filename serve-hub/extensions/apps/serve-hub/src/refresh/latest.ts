/**
 * Runs one load at a time. Asking again while one is in flight queues a single
 * rerun after it, and every answer is applied: changes arriving faster than
 * replies slow the view down, but can never starve it or pile up requests.
 */
export class LatestLoad<T> {
  #busy = false;
  #again = false;
  #disposed = false;

  constructor(
    private readonly load: () => Promise<T>,
    private readonly done: (data: T) => void,
    private readonly failed: (reason: unknown) => void,
  ) {}

  request(): void {
    if (this.#disposed) return;
    if (this.#busy) {
      this.#again = true;
      return;
    }
    this.#busy = true;
    this.load().then(
      (data) => this.#settle(() => this.done(data)),
      (reason: unknown) => this.#settle(() => this.failed(reason)),
    );
  }

  /** Drops a queued rerun; what is in flight still lands. True if one was dropped. */
  hold(): boolean {
    const had = this.#again;
    this.#again = false;
    return had;
  }

  /** Nothing in flight is applied after this, and nothing new starts. */
  dispose(): void {
    this.#disposed = true;
  }

  #settle(apply: () => void): void {
    if (this.#disposed) return;
    this.#busy = false;
    apply();
    if (!this.#again) return;
    this.#again = false;
    this.request();
  }
}
